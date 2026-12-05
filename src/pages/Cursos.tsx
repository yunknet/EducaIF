import { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { api } from '../api'
import type { Curso } from '../api'
import CardCurso from '../components/CardCurso'

const grupos = [
  { nome: 'Categoria', campo: 'categoria', opcoes: [['Tecnologia', 'Tecnologia'], ['Gestão', 'Gestão'], ['Idiomas', 'Idiomas'], ['Design', 'Design']] },
  { nome: 'Nível', campo: 'nivel', opcoes: [['Iniciante', 'Iniciante'], ['Intermediário', 'Intermediário'], ['Avançado', 'Avançado']] },
  { nome: 'Duração', campo: 'duracao', opcoes: [['ate20', 'Até 20h'], ['20a40', '20h a 40h'], ['mais40', 'Mais de 40h']] },
]

type Filtros = Record<string, string[]>

export default function Cursos() {
  const [cursos, setCursos] = useState<Curso[]>([])
  const [texto, setTexto] = useState('')
  const [busca, setBusca] = useState('')
  const [filtros, setFiltros] = useState<Filtros>({ categoria: [], nivel: [], duracao: [] })
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [mostrarFiltros, setMostrarFiltros] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams()
    if (busca) params.set('busca', busca)
    for (const campo in filtros) {
      if (filtros[campo].length) params.set(campo, filtros[campo].join(','))
    }
    setCarregando(true)
    api<Curso[]>('/cursos?' + params.toString())
      .then((lista) => {
        setCursos(lista)
        setErro('')
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [busca, filtros])

  function marcar(campo: string, valor: string) {
    const lista = filtros[campo]
    const nova = lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor]
    setFiltros({ ...filtros, [campo]: nova })
  }

  function limpar() {
    setFiltros({ categoria: [], nivel: [], duracao: [] })
    setTexto('')
    setBusca('')
  }

  return (
    <>
      <section className="bg-light py-14">
        <div className="container-site text-center">
          <h1 className="text-3xl font-extrabold text-titulo md:text-4xl">Nossos Cursos</h1>
          <p className="mt-2 md:text-xl">Encontre o curso ideal para você</p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setBusca(texto)
            }}
            className="mx-auto mt-6 flex max-w-2xl gap-3"
          >
            <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Buscar curso..." className="campo" />
            <button className="botao flex items-center gap-2">
              <FaSearch /> Buscar
            </button>
          </form>
        </div>
      </section>

      <section className="py-12">
        <div className="container-site flex flex-col gap-8 md:flex-row">
          <aside className="md:w-56 md:shrink-0">
            <button onClick={() => setMostrarFiltros(!mostrarFiltros)} className="botao-borda mb-3 w-full md:hidden">
              {mostrarFiltros ? 'Esconder filtros' : 'Mostrar filtros'}
            </button>
            <div className={(mostrarFiltros ? 'block' : 'hidden') + ' bg-white p-5 md:block'}>
              <h2 className="mb-4 text-lg font-bold text-titulo">Filtros</h2>
              {grupos.map((grupo) => (
                <div key={grupo.campo} className="mb-5">
                  <h3 className="mb-2 text-sm font-bold text-titulo">{grupo.nome}</h3>
                  {grupo.opcoes.map(([valor, rotulo]) => (
                    <label key={valor} className="mb-1 flex cursor-pointer items-center gap-2 text-sm">
                      <input type="checkbox" checked={filtros[grupo.campo].includes(valor)} onChange={() => marcar(grupo.campo, valor)} className="h-4 w-4 accent-primary" />
                      {rotulo}
                    </label>
                  ))}
                </div>
              ))}
              <button onClick={limpar} className="botao-borda w-full">
                Limpar filtros
              </button>
            </div>
          </aside>

          <div className="flex-1">
            <p className="mb-4 text-sm font-semibold">
              {carregando ? 'Carregando...' : cursos.length + (cursos.length === 1 ? ' curso encontrado' : ' cursos encontrados')}
            </p>
            {erro && <p className="mb-4 text-sm text-danger">{erro}</p>}
            {!carregando && cursos.length === 0 && !erro && <p>Nenhum curso encontrado com esses filtros.</p>}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cursos.map((curso) => (
                <div key={curso.id} className="border border-light">
                  <CardCurso curso={curso} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
