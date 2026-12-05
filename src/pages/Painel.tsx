import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { FaBookOpen, FaClock, FaSignal, FaUsers, FaLayerGroup, FaUserGraduate, FaChalkboardTeacher, FaCalendarAlt } from 'react-icons/fa'
import { api } from '../api'
import type { Curso } from '../api'
import { useUsuario } from '../components/UsuarioContexto'
import Imagem from '../components/Imagem'
import { imagemDoCurso } from '../imagens'
import CardCurso from '../components/CardCurso'
import avatar from '../assets/imagens/avatar.svg'

// area do usuario logado (aluno ou instrutor)
export default function Painel() {
  const { usuario, carregando, atualizar } = useUsuario()
  const [todos, setTodos] = useState<Curso[]>([])

  useEffect(() => {
    atualizar()
    api<Curso[]>('/cursos').then(setTodos).catch(() => setTodos([]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (carregando) return <p className="container-site py-20">Carregando...</p>
  if (!usuario) return <Navigate to="/login" />

  const meus = usuario.cursos || []
  const outros = todos.filter((c) => !meus.some((m) => m.slug === c.slug) && c.slug !== usuario?.ensina?.slug).slice(0, 4)
  const totalHoras = meus.reduce((soma, c) => soma + c.horas, 0)
  const desde = usuario.criado_em ? new Date(usuario.criado_em).toLocaleDateString('pt-BR') : ''

  return (
    <>
      {/* cabecalho do painel */}
      <section className="bg-secondary py-10 text-white">
        <div className="container-site flex flex-col items-center gap-5 sm:flex-row">
          <img src={avatar} alt="" className="h-20 w-20 rounded-full border-4 border-white" />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-extrabold">Olá, {usuario.nome}!</h1>
            <p className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm sm:justify-start">
              <span className="flex items-center gap-1">
                {usuario.tipo === 'aluno' ? <FaUserGraduate /> : <FaChalkboardTeacher />}
                {usuario.tipo === 'aluno' ? 'Aluno' : 'Instrutor'}
              </span>
              <span>{usuario.email}</span>
              {desde && (
                <span className="flex items-center gap-1">
                  <FaCalendarAlt /> Desde {desde}
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {usuario.tipo === 'instrutor' ? (
        <section className="bg-light py-12">
          <div className="container-site">
            <h2 className="mb-5 text-2xl font-bold text-titulo">Curso que você vai ensinar</h2>
            {usuario.ensina ? (
              <div className="grid bg-white md:grid-cols-[320px_1fr]">
                <Imagem src={imagemDoCurso(usuario.ensina.slug)} alt={usuario.ensina.titulo} className="h-48 md:h-full" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-titulo">{usuario.ensina.titulo}</h3>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <Numero icone={<FaUsers />} valor={usuario.ensina.alunos} texto="Alunos" cor="bg-primary" />
                    <Numero icone={<FaLayerGroup />} valor={usuario.ensina.total_modulos} texto="Módulos" cor="bg-secondary" />
                    <Numero icone={<FaClock />} valor={usuario.ensina.horas + 'h'} texto="Duração" cor="bg-primary" />
                    <Numero icone={<FaSignal />} valor={usuario.ensina.nivel} texto="Nível" cor="bg-secondary" />
                  </div>
                  <p className="mt-4 text-sm">Nossa equipe vai entrar em contato pelo seu e-mail para combinar as aulas.</p>
                  <Link to={'/cursos/' + usuario.ensina.slug} className="botao mt-4">
                    Ver página do curso
                  </Link>
                </div>
              </div>
            ) : (
              <p className="bg-white p-6 text-sm">Nenhum curso escolhido ainda.</p>
            )}

            {usuario.ensina && (
              <>
                <h2 className="mb-5 mt-10 text-2xl font-bold text-titulo">Alunos matriculados no curso</h2>
                {usuario.ensina.lista_alunos.length > 0 ? (
                  <div className="bg-white">
                    {usuario.ensina.lista_alunos.map((aluno, i) => (
                      <div key={i} className="flex items-center gap-4 border-b border-light px-5 py-3 last:border-b-0">
                        <img src={avatar} alt="" className="h-10 w-10 shrink-0 rounded-full" />
                        <p className="flex-1 font-bold text-titulo">{aluno.nome}</p>
                        <p className="flex items-center gap-1 text-xs">
                          <FaCalendarAlt className="text-secondary" /> Desde {new Date(aluno.matriculado_em).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="bg-white p-6 text-sm">Ainda não tem nenhum aluno matriculado neste curso.</p>
                )}
              </>
            )}
          </div>
        </section>
      ) : (
        <section className="bg-light py-12">
          <div className="container-site">
            <div className="mb-8 grid grid-cols-2 gap-3 md:max-w-md">
              <Numero icone={<FaBookOpen />} valor={meus.length} texto="Cursos matriculados" cor="bg-primary" />
              <Numero icone={<FaClock />} valor={totalHoras + 'h'} texto="Horas de curso" cor="bg-secondary" />
            </div>

            <h2 className="mb-5 text-2xl font-bold text-titulo">Meus cursos</h2>
            {meus.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {meus.map((c) => (
                  <div key={c.slug} className="flex flex-col bg-white">
                    <Imagem src={imagemDoCurso(c.slug)} alt={c.titulo} className="h-36" />
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <h3 className="text-lg font-bold text-titulo">{c.titulo}</h3>
                      <p className="flex flex-wrap gap-3 text-xs font-semibold text-gray-600">
                        <span className="flex items-center gap-1">
                          <FaLayerGroup className="text-secondary" /> {c.total_modulos} módulos
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock className="text-primary" /> {c.horas}h
                        </span>
                      </p>
                      {c.matriculado_em && <p className="text-xs">Matriculado em {new Date(c.matriculado_em).toLocaleDateString('pt-BR')}</p>}
                      <Link to={'/cursos/' + c.slug} className="botao mt-auto w-full">
                        Ver curso
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="bg-white p-6 text-sm">
                Você ainda não está matriculado em nenhum curso. Escolha um abaixo!
              </p>
            )}
          </div>
        </section>
      )}

      {outros.length > 0 && (
        <section className="py-12">
          <div className="container-site">
            <h2 className="mb-5 text-2xl font-bold text-titulo">{usuario.tipo === 'aluno' ? 'Outros cursos para você' : 'Outros cursos da EducaIF'}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {outros.map((curso) => (
                <CardCurso key={curso.id} curso={curso} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

type NumeroProps = { icone: React.ReactNode; valor: string | number; texto: string; cor: string }

function Numero({ icone, valor, texto, cor }: NumeroProps) {
  return (
    <div className={'p-4 text-white ' + cor}>
      <div className="flex items-center justify-between gap-2 text-xl font-bold">
        {valor} <span className="text-xl">{icone}</span>
      </div>
      <p className="mt-1 text-xs font-bold">{texto}</p>
    </div>
  )
}
