import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import type { Curso } from '../api'
import { FaBookOpen, FaAward, FaLaptop, FaChalkboardTeacher, FaDoorOpen, FaDesktop } from 'react-icons/fa'
import CardCurso from '../components/CardCurso'
import { useUsuario } from '../components/UsuarioContexto'
import estudante from '../assets/imagens/estudante.svg'
import tempo from '../assets/imagens/tempo.svg'
import professor from '../assets/imagens/professor.svg'

const slides = [
  { titulo: 'Aprenda de graça', subtitulo: 'Cursos online feitos pelos professores do instituto', botao: 'Ver cursos', link: '/cursos', imagem: estudante },
  { titulo: 'Estude no seu tempo', subtitulo: 'As aulas ficam disponíveis quando você quiser', botao: 'Criar minha conta', link: '/cadastro/aluno', imagem: tempo },
  { titulo: 'Quer ensinar?', subtitulo: 'Cadastre-se como instrutor e escolha o curso que quer ensinar', botao: 'Sou instrutor', link: '/cadastro/instrutor', imagem: professor },
]

const informacoes = [
  { icone: FaBookOpen, titulo: 'Cursos gratuitos', texto: 'Todos os cursos são gratuitos para alunos e para a comunidade.' },
  { icone: FaAward, titulo: 'Certificado', texto: 'Ao terminar o curso você recebe um certificado.' },
  { icone: FaLaptop, titulo: 'Aulas online', texto: 'Assista pelo computador ou pelo celular, onde estiver.' },
  { icone: FaChalkboardTeacher, titulo: 'Professores do IF', texto: 'Os cursos são feitos pelos professores do instituto.' },
]

const perguntas = [
  { pergunta: 'Os cursos são pagos?', resposta: 'Não. Todos os cursos da EducaIF são gratuitos, basta criar sua conta e se matricular.' },
  { pergunta: 'Preciso ser aluno do instituto?', resposta: 'Não precisa. Qualquer pessoa pode se cadastrar e fazer os cursos.' },
  { pergunta: 'Como faço para dar aulas?', resposta: 'Faça o cadastro de instrutor e escolha o curso que quer ensinar. Depois a nossa equipe entra em contato pelo seu e-mail para combinar as aulas.' },
]

export default function Home() {
  const [slide, setSlide] = useState(0)
  const [cursos, setCursos] = useState<Curso[]>([])
  const [aberta, setAberta] = useState<number | null>(null)
  const { usuario } = useUsuario()

  useEffect(() => {
    api<Curso[]>('/cursos').then((lista) => setCursos(lista.slice(0, 5))).catch(() => setCursos([]))
  }, [])

  function voltar() {
    setSlide(slide === 0 ? slides.length - 1 : slide - 1)
  }
  function avancar() {
    setSlide(slide === slides.length - 1 ? 0 : slide + 1)
  }

  // quem ja entrou na conta nao precisa ver "criar conta": o botao leva para o painel
  const atual = usuario && slide > 0 ? { ...slides[slide], botao: 'Ir para meu painel', link: '/painel' } : slides[slide]

  return (
    <>
      {/* slider */}
      <section className="container-site py-6">
        <div className="relative flex h-64 items-center overflow-hidden bg-light md:h-80">
          <img src={atual.imagem} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 md:left-auto md:w-1/2 md:opacity-100" />
          <div className="relative z-10 w-full px-12 text-center md:w-1/2">
            <h1 className="text-2xl font-extrabold text-titulo md:text-4xl">{atual.titulo}</h1>
            <p className="mb-5 mt-2 md:text-2xl">{atual.subtitulo}</p>
            <Link to={atual.link} className="botao">
              {atual.botao}
            </Link>
          </div>
          <button onClick={voltar} className="absolute left-2 z-10 bg-secondary px-2 py-3 text-2xl text-white md:left-4" aria-label="Anterior">
            ‹
          </button>
          <button onClick={avancar} className="absolute right-2 z-10 bg-secondary px-2 py-3 text-2xl text-white md:right-4" aria-label="Próximo">
            ›
          </button>
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-3">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} className={'h-1 w-10 ' + (i === slide ? 'bg-primary' : 'bg-secondary')} aria-label={'Slide ' + (i + 1)} />
            ))}
          </div>
        </div>
      </section>

      {/* informacoes importantes */}
      <section className="bg-light py-14">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-extrabold text-titulo md:text-4xl">Informações importantes</h2>
            <p className="mt-3">O que você precisa saber sobre a EducaIF</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {informacoes.map((info) => (
              <div key={info.titulo} className="flex items-center gap-3 bg-white p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-xl text-white">
                  <info.icone />
                </span>
                <div>
                  <h3 className="font-bold text-titulo">{info.titulo}</h3>
                  <p className="text-xs">{info.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* diferenciais */}
      <section className="py-16">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl font-bold text-titulo md:text-3xl">Diferenciais da nossa escola</h2>
            <p className="mt-4 text-sm">
              A EducaIF nasceu dentro do instituto para levar o ensino para fora da sala de aula. Além dos cursos online, os alunos podem usar a estrutura do campus.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-secondary p-5 text-white">
              <div className="flex items-center justify-between text-4xl font-bold">
                20 <FaDoorOpen />
              </div>
              <p className="mt-3 text-sm">Salas ativas disponíveis para diversos estilos de aula, dinâmicas e apresentações de trabalho.</p>
            </div>
            <div className="rounded-lg bg-primary p-5 text-white">
              <div className="flex items-center justify-between text-4xl font-bold">
                6 <FaDesktop />
              </div>
              <p className="mt-3 text-sm">Laboratórios de informática com internet para quem não tem computador em casa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* cursos disponiveis */}
      <section className="bg-light py-16">
        <div className="container-site">
          <h2 className="mb-10 text-center text-2xl font-bold text-titulo md:text-3xl">Cursos Disponíveis</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {cursos.map((curso) => (
              <CardCurso key={curso.id} curso={curso} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/cursos" className="botao">
              Ver todos os cursos
            </Link>
          </div>
        </div>
      </section>

      {/* perguntas frequentes */}
      <section className="py-14">
        <div className="container-site">
          <h2 className="mb-8 text-center text-2xl font-bold text-titulo md:text-3xl">Perguntas Frequentes</h2>
          <div className="flex flex-col gap-2">
            {perguntas.map((item, i) => (
              <div key={item.pergunta} className="border border-secondary bg-white">
                <button onClick={() => setAberta(aberta === i ? null : i)} className="flex w-full items-center justify-between px-6 py-4 text-left md:px-12">
                  <span className="font-bold text-titulo md:text-xl">{item.pergunta}</span>
                  <span className={'text-2xl transition ' + (aberta === i ? 'rotate-180' : '')}>⌄</span>
                </button>
                {aberta === i && <p className="px-6 pb-4 text-sm md:px-12">{item.resposta}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
