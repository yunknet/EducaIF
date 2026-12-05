export type Curso = {
  id: number
  slug: string
  titulo: string
  resumo: string
  categoria: string
  nivel: string
  horas: number
  gratuito: boolean
}

export type Aula = { ordem: number; titulo: string }
export type Modulo = { id: number; ordem: number; titulo: string; aulas: Aula[] }

export type CursoCompleto = Curso & {
  descricao: string
  aprender: string[]
  instrutor_nome: string
  instrutor_cargo: string
  modulos: Modulo[]
  matriculado: boolean
  instrutores: { id: number; nome: string }[]
}

export type Usuario = {
  id: number
  nome: string
  email: string
  tipo: 'aluno' | 'instrutor'
  area?: string | null
  criado_em?: string
  cursos?: CursoDoUsuario[]
  ensina?: (CursoDoUsuario & { alunos: number; lista_alunos: { nome: string; matriculado_em: string }[] }) | null
}

export type CursoDoUsuario = {
  slug: string
  titulo: string
  horas: number
  nivel: string
  total_modulos: number
  matriculado_em?: string
}

// pagina para onde ir depois do login/cadastro (so aceita caminho do proprio site)
export function destinoSeguro(voltar: string | null) {
  return voltar && voltar.startsWith('/') && !voltar.startsWith('//') ? voltar : '/painel'
}

// funcao para chamar a API do servidor
export async function api<T>(caminho: string, metodo = 'GET', corpo?: unknown): Promise<T> {
  const resposta = await fetch('/api' + caminho, {
    method: metodo,
    headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
    body: corpo ? JSON.stringify(corpo) : undefined,
    credentials: 'include',
  })
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(dados.erro || 'Algo deu errado, tente de novo')
  return dados as T
}
