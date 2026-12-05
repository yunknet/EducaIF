import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'
import type { CursoCompleto } from '../api'
import { FaClock, FaSignal, FaAward, FaLayerGroup, FaPlayCircle, FaCheckCircle, FaChalkboardTeacher } from 'react-icons/fa'
import Imagem from '../components/Imagem'
import { imagemDoCurso } from '../imagens'
import avatar from '../assets/imagens/avatar.svg'
import { useUsuario } from '../components/UsuarioContexto'

export default function Curso() {
  const { slug } = useParams()
  const navegar = useNavigate()
  const { usuario, atualizar } = useUsuario()
  const [curso, setCurso] = useState<CursoCompleto | null>(null)
  const [erro, setErro] = useState('')
  const [aberto, setAberto] = useState<number | null>(null)
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    api<CursoCompleto>('/cursos/' + slug)
      .then((dados) => {
        setCurso(dados)
        setAberto(dados.modulos[0]?.id ?? null)
      })
      .catch((e) => setErro(e.message))
  }, [slug, usuario])

  async function matricular() {
    if (!usuario) {
      navegar('/login?voltar=/cursos/' + slug)
      return
    }
    try {
      await api('/cursos/' + slug + '/matricula', 'POST')
      setCurso(curso ? { ...curso, matriculado: true } : curso)
      setMensagem('Matrícula feita! O curso já aparece na sua conta.')
      atualizar()
    } catch (e) {
      setMensagem((e as Error).message)
    }
  }

  if (erro) {
    return (
      <div className="container-site py-20 text-center">
        <p className="mb-4">{erro}</p>
        <Link to="/cursos" className="botao">Voltar para os cursos</Link>
      </div>
    )
  }

  if (!curso) return <p className="container-site py-20">Carregando...</p>

  const totalAulas = curso.modulos.reduce((soma, m) => soma + m.aulas.length, 0)
  const ehInstrutor = usuario?.tipo === 'instrutor'
  const meuCurso = ehInstrutor && usuario?.area === curso.titulo

  return (
    <>
      <section className="bg-light py-12">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1fr_340px]">
          <div>
            <h1 className="text-3xl font-extrabold text-titulo md:text-4xl">{curso.titulo}</h1>
            <p className="mt-3 md:text-xl">{curso.resumo}</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
              <span className="flex items-center gap-1">
                <FaClock className="text-secondary" /> {curso.horas} horas
              </span>
              <span className="flex items-center gap-1">
                <FaSignal className="text-primary" /> {curso.nivel}
              </span>
              <span className="flex items-center gap-1">
                <FaAward className="text-secondary" /> Com certificado
              </span>
              <span className="flex items-center gap-1">
                <FaLayerGroup className="text-primary" /> {curso.modulos.length} módulos
              </span>
            </p>
          </div>
          <div className="bg-white">
            <Imagem src={imagemDoCurso(curso.slug)} alt={curso.titulo} className="h-44" />
            <div className="p-5">
              <p className="mb-3 text-2xl font-bold text-titulo">{curso.gratuito ? 'Gratuito' : 'Pago'}</p>
              {meuCurso ? (
                <>
                  <p className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-3 text-center text-sm font-bold text-white">
                    <FaChalkboardTeacher /> Você é o instrutor deste curso
                  </p>
                  <Link to="/painel" className="botao-borda mt-3 w-full">
                    Ver meu painel
                  </Link>
                </>
              ) : ehInstrutor ? (
                <>
                  <p className="text-sm">Você entrou com uma conta de instrutor. A matrícula nos cursos é só para alunos.</p>
                  <Link to="/painel" className="botao-borda mt-3 w-full">
                    Ver meu painel
                  </Link>
                </>
              ) : curso.matriculado ? (
                <>
                  <p className="rounded-lg bg-sucess px-4 py-3 text-center text-sm font-bold text-white">Você já está matriculado</p>
                  <Link to="/painel" className="botao-borda mt-3 w-full">
                    Ver meus cursos
                  </Link>
                </>
              ) : (
                <button onClick={matricular} className="botao w-full">
                  Matricule-se
                </button>
              )}
              {mensagem && <p className="mt-3 text-sm">{mensagem}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-site">
          <h2 className="mb-3 text-2xl font-bold text-titulo">Sobre o curso</h2>
          <p className="max-w-3xl text-sm">{curso.descricao}</p>
          <h3 className="mb-3 mt-5 font-bold text-titulo">O que você vai aprender</h3>
          <ul className="text-sm leading-7">
            {curso.aprender.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <FaCheckCircle className="shrink-0 text-sucess" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-light py-12">
        <div className="container-site">
          <h2 className="text-2xl font-bold text-titulo">Conteúdo do curso</h2>
          <p className="mb-5 mt-1 text-sm">
            {curso.modulos.length} módulos • {totalAulas} aulas • {curso.horas} horas
          </p>
          <div className="flex flex-col gap-3">
            {curso.modulos.map((modulo) => (
              <div key={modulo.id} className="border border-secondary bg-white">
                <button onClick={() => setAberto(aberto === modulo.id ? null : modulo.id)} className="flex w-full items-center justify-between px-5 py-4 text-left">
                  <span className="font-bold text-titulo">
                    Módulo {modulo.ordem} - {modulo.titulo}
                  </span>
                  <span className="text-xs">{modulo.aulas.length} aulas</span>
                </button>
                {aberto === modulo.id && (
                  <ul className="px-5 pb-4 text-xs leading-6">
                    {modulo.aulas.map((aula) => (
                      <li key={aula.ordem} className="flex items-center gap-2">
                        <FaPlayCircle className="shrink-0 text-primary" /> Aula {aula.ordem} - {aula.titulo}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-site">
          <h2 className="mb-5 text-2xl font-bold text-titulo">{curso.instrutores?.length ? 'Instrutores' : 'Instrutor'}</h2>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex items-center gap-6">
              <img src={avatar} alt={curso.instrutor_nome} className="h-20 w-20 shrink-0 rounded-full" />
              <div>
                <p className="font-bold text-titulo">{curso.instrutor_nome}</p>
                <p className="text-xs">{curso.instrutor_cargo}</p>
              </div>
            </div>
            {(curso.instrutores || []).map((instrutor) => (
              <div key={instrutor.id} className="flex items-center gap-6">
                <img src={avatar} alt={instrutor.nome} className="h-20 w-20 shrink-0 rounded-full" />
                <div>
                  <p className="font-bold text-titulo">{instrutor.nome}</p>
                  <p className="text-xs">{usuario?.id === instrutor.id ? 'Instrutor (você)' : 'Instrutor'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
