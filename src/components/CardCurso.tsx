import { Link } from 'react-router-dom'
import { FaClock, FaSignal } from 'react-icons/fa'
import type { Curso } from '../api'
import Imagem from './Imagem'
import { imagemDoCurso } from '../imagens'

export default function CardCurso({ curso }: { curso: Curso }) {
  return (
    <div className="flex flex-col bg-white">
      <Imagem src={imagemDoCurso(curso.slug)} alt={curso.titulo} className="h-40" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-bold text-titulo">{curso.titulo}</h3>
        <p className="text-sm">{curso.resumo}</p>
        <p className="flex items-center gap-3 text-xs font-semibold text-gray-600">
          <span className="flex items-center gap-1">
            <FaClock className="text-secondary" /> {curso.horas}h
          </span>
          <span className="flex items-center gap-1">
            <FaSignal className="text-primary" /> {curso.nivel}
          </span>
        </p>
        <Link to={'/cursos/' + curso.slug} className="botao mt-auto w-full">
          Ver curso
        </Link>
      </div>
    </div>
  )
}
