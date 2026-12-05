import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { api, destinoSeguro } from '../api'
import Imagem from '../components/Imagem'
import estudante from '../assets/imagens/estudante.svg'
import { useUsuario } from '../components/UsuarioContexto'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [esqueci, setEsqueci] = useState(false)
  const { usuario, carregando, atualizar } = useUsuario()
  const navegar = useNavigate()
  const [params] = useSearchParams()
  const voltar = params.get('voltar')
  const destino = destinoSeguro(voltar)

  async function entrar(e: FormEvent) {
    e.preventDefault()
    setEnviando(true)
    setErro('')
    try {
      await api('/login', 'POST', { email, senha })
      await atualizar()
      navegar(destino)
    } catch (erro) {
      setErro((erro as Error).message)
      setEnviando(false)
    }
  }

  // quem ja esta logado nao precisa ver a tela de login
  if (!carregando && usuario && !enviando) return <Navigate to={destino} replace />

  return (
    <section className="bg-light py-14">
      <div className="container-site grid items-center gap-10 md:grid-cols-2">
        <div className="hidden md:block">
          <h1 className="text-4xl font-extrabold text-titulo">Bem-vindo de volta!</h1>
          <p className="mb-6 mt-3 text-xl">Entre na sua conta para continuar seus cursos.</p>
          <Imagem src={estudante} alt="Aluno estudando" className="h-64" />
        </div>

        <div>
          <div className="mb-5 md:hidden">
            <h1 className="text-3xl font-extrabold text-titulo">Bem-vindo de volta!</h1>
            <p className="mt-2">Entre na sua conta para continuar seus cursos.</p>
          </div>

          <form onSubmit={entrar} className="flex flex-col gap-4 bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold text-titulo">Entrar</h2>
            <label className="text-xs font-bold">
              E-mail
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Digite seu e-mail" className="campo mt-1 font-normal" />
            </label>
            <label className="text-xs font-bold">
              Senha
              <input required type="password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Digite sua senha" className="campo mt-1 font-normal" />
            </label>

            <button type="button" onClick={() => setEsqueci(!esqueci)} className="self-start text-xs font-bold underline">
              Esqueci minha senha
            </button>
            {esqueci && (
              <p className="text-xs">
                Mande uma mensagem pela página de <Link to="/sobre#contato" className="underline">contato</Link> com o seu e-mail que a equipe ajuda a recuperar a senha.
              </p>
            )}

            {erro && <p className="text-sm text-danger">{erro}</p>}

            <button disabled={enviando} className="botao w-full">
              {enviando ? 'Entrando...' : 'Entrar'}
            </button>
            <p className="text-sm font-semibold">Ainda não tem conta?</p>
            <Link to={'/cadastro/aluno' + (voltar ? '?voltar=' + encodeURIComponent(voltar) : '')} className="botao-borda w-full">
              Criar conta
            </Link>
          </form>
        </div>
      </div>
    </section>
  )
}
