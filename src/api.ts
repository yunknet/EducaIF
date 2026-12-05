export type Curso = {
  id: number
  slug: string
  titulo: string
  resumo: string
  categoria: string
  nivel: string
  horas: number
  gratuito: boolean
}

export type Aula = { ordem: number; titulo: string }
export type Modulo = { id: number; ordem: number; titulo: string; aulas: Aula[] }

export type CursoCompleto = Curso & {
  descricao: string
  aprender: string[]
  instrutor_nome: string
  instrutor_cargo: string
  modulos: Modulo[]
  matriculado: boolean
}

export type Usuario = {
  id: number
  nome: string
  email: string
  tipo: 'aluno' | 'instrutor'
  cursos?: { slug: string; titulo: string }[]
}

// funcao para chamar a API do servidor
export async function api<T>(caminho: string, metodo = 'GET', corpo?: unknown): Promise<T> {
  const resposta = await fetch('/api' + caminho, {
    method: metodo,
    headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
    body: corpo ? JSON.stringify(corpo) : undefined,
    credentials: 'include',
  })
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(dados.erro || 'Algo deu errado, tente de novo')
  return dados as T
}
