import { useState } from 'react'
import type { FormEvent } from 'react'
import { api } from '../api'
import Imagem from '../components/Imagem'

const numeros = [
  { valor: '1200', texto: 'Alunos matriculados', escuro: true },
  { valor: '35', texto: 'Cursos disponíveis', escuro: false },
  { valor: '18', texto: 'Instrutores', escuro: true },
  { valor: '98%', texto: 'Alunos satisfeitos', escuro: false },
]

const contatos = [
  ['Endereço', 'Rua das Flores, 123 - Centro'],
  ['Telefone', '(11) 4002-8922'],
  ['E-mail', 'contato@educaif.edu.br'],
  ['Horário', 'Segunda a sexta, das 8h às 17h'],
]

export default function Sobre() {
  const [form, setForm] = useState({ nome: '', email: '', assunto: '', mensagem: '' })
  const [enviando, setEnviando] = useState(false)
  const [aviso, setAviso] = useState({ texto: '', ok: false })

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setEnviando(true)
    try {
      await api('/contato', 'POST', form)
      setAviso({ texto: 'Mensagem enviada! Vamos responder em até 2 dias úteis.', ok: true })
      setForm({ nome: '', email: '', assunto: '', mensagem: '' })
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
          <Imagem className="h-56 md:h-72" />
        </div>
      </section>

      <section className="bg-cinza py-14">
        <div className="container-site">
          <h2 className="mb-8 text-center text-2xl font-bold text-titulo md:text-3xl">Nossos números</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {numeros.map((n) => (
              <div key={n.texto} className={'p-5 text-white ' + (n.escuro ? 'bg-black' : 'bg-gray-500')}>
                <p className="text-3xl font-bold md:text-5xl">{n.valor}</p>
                <p className="mt-1 text-xs font-bold md:text-sm">{n.texto}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="contato" className="container-site mt-16 grid scroll-mt-24 gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="mb-3 text-2xl font-bold text-titulo md:text-3xl">Fale com a gente</h2>
            <p className="mb-5 text-sm">Tem alguma dúvida? Mande uma mensagem que respondemos em até 2 dias úteis.</p>
            {contatos.map(([titulo, valor]) => (
              <div key={titulo} className="mb-3 text-xs">
                <p className="font-bold text-titulo">{titulo}</p>
                <p>{valor}</p>
              </div>
            ))}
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
            {aviso.texto && <p className={'text-sm ' + (aviso.ok ? 'text-green-700' : 'text-danger')}>{aviso.texto}</p>}
            <button disabled={enviando} className="botao">
              {enviando ? 'Enviando...' : 'Enviar mensagem'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
