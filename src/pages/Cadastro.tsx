import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { FaUserGraduate, FaChalkboardTeacher } from 'react-icons/fa'
import { api, destinoSeguro } from '../api'
import type { Curso } from '../api'
import { useUsuario } from '../components/UsuarioContexto'

type Props = { tipo: 'aluno' | 'instrutor' }

const opcoes = [
  { tipo: 'aluno', titulo: 'Sou aluno', texto: 'Quero fazer cursos e acompanhar minhas aulas.', link: '/cadastro/aluno' },
  { tipo: 'instrutor', titulo: 'Sou instrutor', texto: 'Quero ensinar um dos cursos da EducaIF.', link: '/cadastro/instrutor' },
]

export default function Cadastro({ tipo }: Props) {
  const [form, setForm] = useState({ nome: '', email: '', senha: '', confirmar: '', area: '' })
  const [aceito, setAceito] = useState(false)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [cursos, setCursos] = useState<Curso[]>([])
  const { usuario, carregando, atualizar } = useUsuario()
  const navegar = useNavigate()
  const [params] = useSearchParams()
  const voltar = params.get('voltar')
  const destino = destinoSeguro(voltar)
  const comVoltar = voltar ? '?voltar=' + encodeURIComponent(voltar) : ''

  // lista de cursos para o instrutor escolher
  useEffect(() => {
    if (tipo === 'instrutor') {
      api<Curso[]>('/cursos').then(setCursos).catch(() => setCursos([]))
    }
  }, [tipo])

  function mudar(campo: string, valor: string) {
    setForm({ ...form, [campo]: valor })
  }

  async function cadastrar(e: FormEvent) {
    e.preventDefault()
    setErro('')
    if (form.senha !== form.confirmar) {
      setErro('As senhas não são iguais')
      return
    }
    if (!aceito) {
      setErro('Você precisa aceitar os termos de uso')
      return
    }
    setEnviando(true)
    try {
      await api('/cadastro', 'POST', { nome: form.nome, email: form.email, senha: form.senha, tipo, area: form.area })
      await atualizar()
      navegar(destino)
    } catch (erro) {
      setErro((erro as Error).message)
      setEnviando(false)
    }
  }

  // quem ja esta logado nao precisa criar outra conta
  if (!carregando && usuario && !enviando) return <Navigate to={destino} replace />

  return (
    <section className="bg-light py-14">
      <div className="container-site flex flex-col items-center">
        <h1 className="text-center text-3xl font-extrabold text-titulo md:text-4xl">
          {tipo === 'aluno' ? 'Cadastro de aluno' : 'Cadastro de instrutor'}
        </h1>
        <p className="mt-2 text-center md:text-xl">Escolha como você quer usar a EducaIF</p>

        <div className="mt-8 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
          {opcoes.map((op) => (
            <Link key={op.tipo} to={op.link + comVoltar}className={'bg-white p-6 ' + (op.tipo === tipo ? 'border-[3px] border-primary' : 'border border-gray-400')}>
              <div className={'mb-3 flex h-12 w-12 items-center justify-center rounded-full text-xl text-white ' + (op.tipo === tipo ? 'bg-primary' : 'bg-secondary')}>
                {op.tipo === 'aluno' ? <FaUserGraduate /> : <FaChalkboardTeacher />}
              </div>
              <h2 className="text-xl font-bold text-titulo">{op.titulo}</h2>
              <p className="mt-1 text-sm">{op.texto}</p>
            </Link>
          ))}
        </div>

        <form onSubmit={cadastrar} className="mt-6 w-full max-w-2xl bg-white p-6 md:p-8">
          <h2 className="mb-4 text-xl font-bold text-titulo">Seus dados</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold">
              Nome completo
              <input required value={form.nome} onChange={(e) => mudar('nome', e.target.value)} placeholder="Digite seu nome" className="campo mt-1 font-normal" />
            </label>
            <label className="text-xs font-bold">
              E-mail
              <input required type="email" value={form.email} onChange={(e) => mudar('email', e.target.value)} placeholder="Digite seu e-mail" className="campo mt-1 font-normal" />
            </label>
            {tipo === 'instrutor' && (
              <label className="text-xs font-bold sm:col-span-2">
                Curso que você quer ensinar
                <select required value={form.area} onChange={(e) => mudar('area', e.target.value)} className="campo mt-1 font-normal">
                  <option value="">Selecione um curso</option>
                  {cursos.map((c) => (
                    <option key={c.id} value={c.titulo}>
                      {c.titulo}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="text-xs font-bold">
              Senha
              <input required type="password" minLength={6} value={form.senha} onChange={(e) => mudar('senha', e.target.value)} placeholder="Crie uma senha" className="campo mt-1 font-normal" />
            </label>
            <label className="text-xs font-bold">
              Confirmar senha
              <input required type="password" value={form.confirmar} onChange={(e) => mudar('confirmar', e.target.value)} placeholder="Repita a senha" className="campo mt-1 font-normal" />
            </label>
          </div>

          <label className="mt-4 flex items-center gap-2 text-xs">
            <input type="checkbox" checked={aceito} onChange={(e) => setAceito(e.target.checked)} className="h-4 w-4 accent-primary" />
            Li e aceito os termos de uso
          </label>

          {erro && <p className="mt-3 text-sm text-danger">{erro}</p>}

          <button disabled={enviando} className="botao mt-5 w-full">
            {enviando ? 'Criando conta...' : 'Criar conta'}
          </button>
          <p className="mt-4 text-center text-sm">
            Já tem conta?{' '}
            <Link to={"/login" + comVoltar} className="font-bold underline">
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </section>
  )
}
