import { Link } from 'react-router-dom'
import type { Curso } from '../api'
import Imagem from './Imagem'

export default function CardCurso({ curso }: { curso: Curso }) {
  return (
    <div className="flex flex-col bg-white">
      <Imagem className="h-40" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-bold text-titulo">{curso.titulo}</h3>
        <p className="text-sm">{curso.resumo}</p>
        <p className="text-xs font-semibold text-gray-600">
          {curso.horas}h • {curso.nivel}
        </p>
        <Link to={'/cursos/' + curso.slug} className="botao mt-auto w-full">
          Ver curso
        </Link>
      </div>
    </div>
  )
}
