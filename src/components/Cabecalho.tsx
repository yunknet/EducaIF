import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa'
import logo from '../assets/logo-horizontal-color.png'
import { useUsuario } from './UsuarioContexto'

const menu = [
  { nome: 'Home', link: '/' },
  { nome: 'Cursos', link: '/cursos' },
  { nome: 'Sobre', link: '/sobre' },
  { nome: 'Contato', link: '/sobre#contato' },
]

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const { usuario, sair } = useUsuario()
  const navegar = useNavigate()
  const { hash } = useLocation()

  // Sobre e Contato ficam na mesma pagina, entao olha o #contato
  function ativo(link: string, isActive: boolean) {
    if (link === '/sobre#contato') return isActive && hash === '#contato'
    if (link === '/sobre') return isActive && hash !== '#contato'
    return isActive
  }

  async function fazerLogout() {
    await sair()
    setAberto(false)
    navegar('/')
  }

  return (
    <header className="sticky top-0 z-30 bg-white shadow-md">
      <div className="container-site flex h-20 items-center justify-between">
        <Link to="/">
          <img src={logo} alt="EducaIF" className="h-10 md:h-12" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {menu.map((item) => (
            <NavLink
              key={item.nome}
              to={item.link}
              end
              className={({ isActive }) => 'text-sm font-semibold ' + (ativo(item.link, isActive) ? 'text-primary' : 'hover:text-secondary')}
            >
              {item.nome}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {usuario ? (
            <>
              <Link to="/painel" className="flex items-center gap-2 text-sm font-semibold hover:text-primary">
                <FaUserCircle className="text-2xl text-secondary" />
                <span className="leading-tight">
                  Olá, {usuario.nome.split(' ')[0]}
                  <span className="block text-xs font-normal text-gray-600">{usuario.tipo === 'aluno' ? 'Aluno' : 'Instrutor'}</span>
                </span>
              </Link>
              <button onClick={fazerLogout} className="botao-borda">
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="botao-borda">
                Entrar
              </Link>
              <Link to="/cadastro/aluno" className="botao">
                Cadastre-se
              </Link>
            </>
          )}
        </div>

        {/* menu do celular */}
        <button onClick={() => setAberto(!aberto)} className="md:hidden" aria-label="Abrir menu">
          <div className="flex h-9 w-9 flex-col justify-center gap-1.5 rounded bg-secondary p-2">
            <span className="h-0.5 w-full bg-white" />
            <span className="h-0.5 w-full bg-white" />
            <span className="h-0.5 w-full bg-white" />
          </div>
        </button>
      </div>

      {aberto && (
        <div className="fixed inset-0 top-20 z-40 md:hidden" onClick={() => setAberto(false)}>
          <div className="ml-auto h-full w-3/4 bg-secondary-active p-8 text-white" onClick={(e) => e.stopPropagation()}>
            <ul className="flex list-disc flex-col gap-5 pl-5 text-xl font-bold">
              {menu.map((item) => (
                <li key={item.nome}>
                  <Link to={item.link} onClick={() => setAberto(false)}>
                    {item.nome}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3">
              {usuario ? (
                <>
                  <Link to="/painel" onClick={() => setAberto(false)} className="botao-borda">
                    Minha conta
                  </Link>
                  <button onClick={fazerLogout} className="botao-borda">
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setAberto(false)} className="botao-borda">
                    Entrar
                  </Link>
                  <Link to="/cadastro/aluno" onClick={() => setAberto(false)} className="botao-borda">
                    Cadastre-se
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
