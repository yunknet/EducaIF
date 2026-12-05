import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../api'
import type { Curso } from '../api'
import { useUsuario } from '../components/UsuarioContexto'
import { FaUserGraduate, FaBookOpen, FaChalkboardTeacher, FaSmile, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import Imagem from '../components/Imagem'
import escola from '../assets/imagens/escola.svg'

const numerosFixos = [
  { valor: '1200', texto: 'Alunos matriculados', escuro: true, icone: <FaUserGraduate /> },
  { valor: '35', texto: 'Cursos disponíveis', escuro: false, icone: <FaBookOpen /> },
  { valor: '18', texto: 'Instrutores', escuro: true, icone: <FaChalkboardTeacher /> },
  { valor: '98%', texto: 'Alunos satisfeitos', escuro: false, icone: <FaSmile /> },
]

const contatos = [
  { titulo: 'Endereço', valor: 'IFNMG - Campus Pirapora, Rua Humberto Mallard, 1355 - Santos Dumont, Pirapora - MG, CEP 39274-140', icone: <FaMapMarkerAlt /> },
  { titulo: 'Telefone', valor: '+55 38 9 9999-9999', icone: <FaPhoneAlt /> },
  { titulo: 'E-mail', valor: 'contato@educaif.edu.br', icone: <FaEnvelope /> },
  { titulo: 'Horário', valor: 'Segunda a sexta, das 8h às 17h', icone: <FaClock /> },
]

// redes sociais (so representacao, sem link)
const redes = [
  { nome: 'Instagram', usuario: '@educaif', icone: <FaInstagram />, cor: 'bg-primary' },
  { nome: 'Facebook', usuario: '/educaif', icone: <FaFacebookF />, cor: 'bg-secondary' },
  { nome: 'YouTube', usuario: 'EducaIF', icone: <FaYoutube />, cor: 'bg-primary' },
  { nome: 'LinkedIn', usuario: 'EducaIF', icone: <FaLinkedinIn />, cor: 'bg-secondary' },
  { nome: 'WhatsApp', usuario: '+55 38 9 9999-9999', icone: <FaWhatsapp />, cor: 'bg-primary' },
]

export default function Sobre() {
  const { usuario } = useUsuario()
  const [form, setForm] = useState({ nome: '', email: '', assunto: '', mensagem: '' })
  const [enviando, setEnviando] = useState(false)
  const [aviso, setAviso] = useState({ texto: '', ok: false })
  const [totalCursos, setTotalCursos] = useState<number | null>(null)

  // numero de cursos vem do banco, para bater com o catalogo
  useEffect(() => {
    api<Curso[]>('/cursos').then((lista) => setTotalCursos(lista.length)).catch(() => setTotalCursos(null))
  }, [])

  // se a pessoa esta logada, ja preenche nome e e-mail
  useEffect(() => {
    if (usuario) setForm((f) => ({ ...f, nome: f.nome || usuario.nome, email: f.email || usuario.email }))
  }, [usuario])

  const numeros = numerosFixos.map((n) => (n.texto === 'Cursos disponíveis' && totalCursos !== null ? { ...n, valor: String(totalCursos) } : n))

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setEnviando(true)
    try {
      await api('/contato', 'POST', form)
      setAviso({ texto: 'Mensagem enviada! Vamos responder em até 2 dias úteis.', ok: true })
      setForm({ nome: usuario?.nome || '', email: usuario?.email || '', assunto: '', mensagem: '' })
    } catch (erro) {
      setAviso({ texto: (erro as Error).message, ok: false })
    }
    setEnviando(false)
  }

  function mudar(campo: string, valor: string) {
    setForm({ ...form, [campo]: valor })
  }

  return (
    <>
      <section className="py-14">
        <div className="container-site grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="mb-4 text-3xl font-extrabold text-titulo md:text-4xl">Sobre a EducaIF</h1>
            <p className="mb-4 text-sm">
              A EducaIF é a escola online do instituto. Nosso objetivo é levar educação de qualidade para todos, com cursos gratuitos e professores da própria instituição.
            </p>
            <p className="text-sm">Começamos em 2020 com poucos cursos e hoje atendemos alunos de várias cidades.</p>
          </div>
          <Imagem src={escola} alt="Escola EducaIF" className="h-56 md:h-72" />
        </div>
      </section>

      <section className="bg-light py-14">
        <div className="container-site">
          <h2 className="mb-8 text-center text-2xl font-bold text-titulo md:text-3xl">Nossos números</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {numeros.map((n) => (
              <div key={n.texto} className={'p-5 text-white ' + (n.escuro ? 'bg-secondary' : 'bg-primary')}>
                <div className="flex items-center justify-between">
                  <p className="text-3xl font-bold md:text-5xl">{n.valor}</p>
                  <span className="text-2xl md:text-3xl">{n.icone}</span>
                </div>
                <p className="mt-1 text-xs font-bold md:text-sm">{n.texto}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="contato" className="container-site mt-16 grid scroll-mt-24 gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="mb-3 text-2xl font-bold text-titulo md:text-3xl">Fale com a gente</h2>
            <p className="mb-5 text-sm">Tem alguma dúvida? Mande uma mensagem que respondemos em até 2 dias úteis.</p>
            {contatos.map((c) => (
              <div key={c.titulo} className="mb-3 flex items-center gap-3 text-xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-white">{c.icone}</span>
                <div>
                  <p className="font-bold text-titulo">{c.titulo}</p>
                  <p>{c.valor}</p>
                </div>
              </div>
            ))}

            <h3 className="mb-3 mt-8 text-lg font-bold text-titulo">Siga nossas redes sociais</h3>
            <div className="flex flex-col gap-2">
              {redes.map((r) => (
                <div key={r.nome} className="flex items-center gap-3 bg-white p-2 text-xs">
                  <span className={'flex h-9 w-9 shrink-0 items-center justify-center rounded text-lg text-white ' + r.cor}>{r.icone}</span>
                  <div>
                    <p className="font-bold text-titulo">{r.nome}</p>
                    <p>{r.usuario}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={enviar} className="flex flex-col gap-4 bg-white p-6">
            <label className="text-xs font-bold">
              Nome
              <input required value={form.nome} onChange={(e) => mudar('nome', e.target.value)} placeholder="Digite seu nome" className="campo mt-1 font-normal" />
            </label>
            <label className="text-xs font-bold">
              E-mail
              <input required type="email" value={form.email} onChange={(e) => mudar('email', e.target.value)} placeholder="Digite seu e-mail" className="campo mt-1 font-normal" />
            </label>
            <label className="text-xs font-bold">
              Assunto
              <input required value={form.assunto} onChange={(e) => mudar('assunto', e.target.value)} placeholder="Sobre o que você quer falar?" className="campo mt-1 font-normal" />
            </label>
            <label className="text-xs font-bold">
              Mensagem
              <textarea required rows={4} value={form.mensagem} onChange={(e) => mudar('mensagem', e.target.value)} placeholder="Escreva sua mensagem" className="campo mt-1 font-normal" />
            </label>
            {aviso.texto && <p className={'text-sm ' + (aviso.ok ? 'text-sucess' : 'text-danger')}>{aviso.texto}</p>}
            <button disabled={enviando} className="botao">
              {enviando ? 'Enviando...' : 'Enviar mensagem'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
