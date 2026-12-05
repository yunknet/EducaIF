import express from 'express'
import path from 'node:path'
import { db } from './db.mjs'
import { gerarHash, conferirSenha, hashToken, novoToken } from './senha.mjs'
import { iniciarBanco } from './iniciar-banco.mjs'

const app = express()
app.use(express.json())

const NOME_COOKIE = 'educaif_sessao'

function lerCookie(req) {
  const cookies = (req.headers.cookie || '').split(';').map((c) => c.trim())
  const achado = cookies.find((c) => c.startsWith(NOME_COOKIE + '='))
  return achado ? achado.slice(NOME_COOKIE.length + 1) : null
}

async function usuarioLogado(req) {
  const token = lerCookie(req)
  if (!token) return null
  const { rows } = await db.query(
    `SELECT u.id, u.nome, u.email, u.tipo, u.area, u.criado_em FROM sessoes s
     JOIN usuarios u ON u.id = s.usuario_id
     WHERE s.token = $1 AND s.expira_em > NOW()`,
    [hashToken(token)],
  )
  return rows[0] || null
}

async function criarSessao(res, usuarioId) {
  const token = novoToken()
  await db.query(
    `INSERT INTO sessoes (token, usuario_id, expira_em) VALUES ($1, $2, NOW() + INTERVAL '7 days')`,
    [hashToken(token), usuarioId],
  )
  res.cookie(NOME_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  })
}

// ---------- cursos ----------

app.get('/api/cursos', async (req, res) => {
  const filtros = []
  const valores = []

  if (req.query.busca) {
    valores.push('%' + req.query.busca + '%')
    filtros.push(`(titulo ILIKE $${valores.length} OR resumo ILIKE $${valores.length})`)
  }
  if (req.query.categoria) {
    valores.push(String(req.query.categoria).split(','))
    filtros.push(`categoria = ANY($${valores.length})`)
  }
  if (req.query.nivel) {
    valores.push(String(req.query.nivel).split(','))
    filtros.push(`nivel = ANY($${valores.length})`)
  }
  if (req.query.duracao) {
    const partes = []
    for (const d of String(req.query.duracao).split(',')) {
      if (d === 'ate20') partes.push('horas <= 20')
      if (d === '20a40') partes.push('(horas > 20 AND horas <= 40)')
      if (d === 'mais40') partes.push('horas > 40')
    }
    if (partes.length) filtros.push('(' + partes.join(' OR ') + ')')
  }

  const where = filtros.length ? 'WHERE ' + filtros.join(' AND ') : ''
  const { rows } = await db.query(
    `SELECT id, slug, titulo, resumo, categoria, nivel, horas, gratuito FROM cursos ${where} ORDER BY id`,
    valores,
  )
  res.json(rows)
})

app.get('/api/cursos/:slug', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM cursos WHERE slug = $1', [req.params.slug])
  const curso = rows[0]
  if (!curso) return res.status(404).json({ erro: 'Curso não encontrado' })

  const modulos = await db.query('SELECT id, ordem, titulo FROM modulos WHERE curso_id = $1 ORDER BY ordem', [curso.id])
  const aulas = await db.query(
    `SELECT a.modulo_id, a.ordem, a.titulo FROM aulas a
     JOIN modulos m ON m.id = a.modulo_id
     WHERE m.curso_id = $1 ORDER BY a.ordem`,
    [curso.id],
  )

  curso.modulos = modulos.rows.map((m) => ({
    ...m,
    aulas: aulas.rows.filter((a) => a.modulo_id === m.id),
  }))

  // instrutores que escolheram este curso no cadastro
  const instrutores = await db.query(
    "SELECT id, nome FROM usuarios WHERE tipo = 'instrutor' AND area = $1 ORDER BY criado_em",
    [curso.titulo],
  )
  curso.instrutores = instrutores.rows

  const usuario = await usuarioLogado(req)
  curso.matriculado = false
  if (usuario) {
    const m = await db.query('SELECT 1 FROM matriculas WHERE usuario_id = $1 AND curso_id = $2', [usuario.id, curso.id])
    curso.matriculado = m.rowCount > 0
  }

  res.json(curso)
})

app.post('/api/cursos/:slug/matricula', async (req, res) => {
  const usuario = await usuarioLogado(req)
  if (!usuario) return res.status(401).json({ erro: 'Faça login para se matricular' })
  if (usuario.tipo !== 'aluno') return res.status(403).json({ erro: 'Só alunos podem se matricular' })

  const { rows } = await db.query('SELECT id FROM cursos WHERE slug = $1', [req.params.slug])
  if (!rows[0]) return res.status(404).json({ erro: 'Curso não encontrado' })

  await db.query(
    'INSERT INTO matriculas (usuario_id, curso_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [usuario.id, rows[0].id],
  )
  res.json({ ok: true })
})

// ---------- login e cadastro ----------

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())
}

app.post('/api/cadastro', async (req, res) => {
  const { nome, email, senha, tipo, area } = req.body || {}

  if (!String(nome || '').trim() || !email || !senha) return res.status(400).json({ erro: 'Preencha todos os campos' })
  if (!emailValido(email)) return res.status(400).json({ erro: 'Digite um e-mail válido' })
  if (tipo !== 'aluno' && tipo !== 'instrutor') return res.status(400).json({ erro: 'Tipo de cadastro inválido' })
  if (String(senha).length < 6) return res.status(400).json({ erro: 'A senha precisa ter pelo menos 6 caracteres' })
  if (String(nome).length > 120 || String(email).length > 160 || String(area || '').length > 120) {
    return res.status(400).json({ erro: 'Algum campo ficou grande demais' })
  }

  // instrutor precisa escolher um curso que existe
  if (tipo === 'instrutor') {
    const curso = await db.query('SELECT 1 FROM cursos WHERE titulo = $1', [String(area || '')])
    if (curso.rowCount === 0) return res.status(400).json({ erro: 'Selecione um curso válido para ensinar' })
  }

  const emailLimpo = String(email).trim().toLowerCase()
  const existe = await db.query('SELECT 1 FROM usuarios WHERE email = $1', [emailLimpo])
  if (existe.rowCount > 0) return res.status(400).json({ erro: 'Esse e-mail já está cadastrado' })

  const hash = await gerarHash(String(senha))
  const { rows } = await db.query(
    'INSERT INTO usuarios (nome, email, senha, tipo, area) VALUES ($1, $2, $3, $4, $5) RETURNING id, nome, email, tipo',
    [String(nome).trim(), emailLimpo, hash, tipo, tipo === 'instrutor' ? area || null : null],
  )

  await criarSessao(res, rows[0].id)
  res.json(rows[0])
})

app.post('/api/login', async (req, res) => {
  const { email, senha } = req.body || {}
  if (!email || !senha) return res.status(400).json({ erro: 'Informe e-mail e senha' })

  const { rows } = await db.query('SELECT * FROM usuarios WHERE email = $1', [String(email).trim().toLowerCase()])
  const usuario = rows[0]
  if (!usuario || !(await conferirSenha(String(senha), usuario.senha))) {
    return res.status(401).json({ erro: 'E-mail ou senha incorretos' })
  }

  await criarSessao(res, usuario.id)
  res.json({ id: usuario.id, nome: usuario.nome, email: usuario.email, tipo: usuario.tipo })
})

app.get('/api/eu', async (req, res) => {
  const usuario = await usuarioLogado(req)
  if (!usuario) return res.status(401).json({ erro: 'Não está logado' })

  const { rows } = await db.query(
    `SELECT c.slug, c.titulo, c.horas, c.nivel, m.criado_em AS matriculado_em,
       (SELECT COUNT(*) FROM modulos WHERE curso_id = c.id)::int AS total_modulos
     FROM matriculas m JOIN cursos c ON c.id = m.curso_id
     WHERE m.usuario_id = $1 ORDER BY m.criado_em DESC`,
    [usuario.id],
  )

  // instrutor: curso que ele escolheu e quantos alunos tem
  let ensina = null
  if (usuario.tipo === 'instrutor' && usuario.area) {
    const r = await db.query(
      `SELECT c.slug, c.titulo, c.horas, c.nivel,
         (SELECT COUNT(*) FROM matriculas WHERE curso_id = c.id)::int AS alunos,
         (SELECT COUNT(*) FROM modulos WHERE curso_id = c.id)::int AS total_modulos
       FROM cursos c WHERE c.titulo = $1`,
      [usuario.area],
    )
    ensina = r.rows[0] || null

    // alunos matriculados no curso dele
    if (ensina) {
      const alunos = await db.query(
        `SELECT u.nome, m.criado_em AS matriculado_em FROM matriculas m
         JOIN usuarios u ON u.id = m.usuario_id
         JOIN cursos c ON c.id = m.curso_id
         WHERE c.slug = $1 ORDER BY m.criado_em DESC`,
        [ensina.slug],
      )
      ensina.lista_alunos = alunos.rows
    }
  }

  res.json({ ...usuario, cursos: rows, ensina })
})

app.post('/api/logout', async (req, res) => {
  const token = lerCookie(req)
  if (token) await db.query('DELETE FROM sessoes WHERE token = $1', [hashToken(token)])
  res.clearCookie(NOME_COOKIE, { path: '/' })
  res.json({ ok: true })
})

// ---------- contato ----------

app.post('/api/contato', async (req, res) => {
  const { nome, email, assunto, mensagem } = req.body || {}
  if (![nome, email, assunto, mensagem].every((v) => String(v || '').trim())) return res.status(400).json({ erro: 'Preencha todos os campos' })
  if (!emailValido(email)) return res.status(400).json({ erro: 'Digite um e-mail válido' })
  if (String(nome).length > 120 || String(email).length > 160 || String(assunto).length > 160 || String(mensagem).length > 5000) {
    return res.status(400).json({ erro: 'Algum campo ficou grande demais' })
  }

  await db.query(
    'INSERT INTO mensagens (nome, email, assunto, mensagem) VALUES ($1, $2, $3, $4)',
    [String(nome).trim(), String(email).trim(), String(assunto).trim(), String(mensagem).trim()],
  )
  res.json({ ok: true })
})

// ---------- site (depois do npm run build) ----------

const pastaSite = path.resolve('dist')
app.use(express.static(pastaSite))
app.get('/{*qualquer}', (req, res) => {
  res.sendFile(path.join(pastaSite, 'index.html'))
})

app.use((erro, req, res, next) => {
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'Dados inválidos' })
  }
  console.error(erro)
  res.status(500).json({ erro: 'Erro no servidor' })
})

await iniciarBanco()

const porta = process.env.PORT || 3001
app.listen(porta, () => {
  console.log('Servidor rodando em http://localhost:' + porta)
})
