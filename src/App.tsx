import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import { UsuarioProvider } from './components/UsuarioContexto'
import Home from './pages/Home'
import Cursos from './pages/Cursos'
import Curso from './pages/Curso'
import Sobre from './pages/Sobre'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Painel from './pages/Painel'
import NaoEncontrado from './pages/NaoEncontrado'

// volta pro topo quando troca de pagina (ou vai ate o #contato)
function Rolagem() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 100)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <UsuarioProvider>
      <Rolagem />
      <div className="flex min-h-screen flex-col">
      <Cabecalho />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/cursos/:slug" element={<Curso />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro/aluno" element={<Cadastro tipo="aluno" />} />
          <Route path="/cadastro/instrutor" element={<Cadastro tipo="instrutor" />} />
          <Route path="/painel" element={<Painel />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
      <Rodape />
      </div>
    </UsuarioProvider>
  )
}
