import { Link, Navigate } from 'react-router-dom'
import { useUsuario } from '../components/UsuarioContexto'

// pagina simples depois do login (o painel interno nao faz parte do trabalho)
export default function Painel() {
  const { usuario, carregando } = useUsuario()

  if (carregando) return <p className="container-site py-20">Carregando...</p>
  if (!usuario) return <Navigate to="/login" />

  return (
    <section className="bg-light py-14">
      <div className="container-site">
        <h1 className="text-3xl font-extrabold text-titulo">Olá, {usuario.nome}!</h1>
        <p className="mt-2">
          Você está logado como <b>{usuario.tipo === 'aluno' ? 'aluno' : 'instrutor'}</b> ({usuario.email}).
        </p>

        <div className="mt-8 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-titulo">Meus cursos</h2>
          {usuario.cursos && usuario.cursos.length > 0 ? (
            <ul className="list-disc pl-5 text-sm leading-7">
              {usuario.cursos.map((c) => (
                <li key={c.slug}>
                  <Link to={'/cursos/' + c.slug} className="underline">
                    {c.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm">
              Você ainda não está matriculado em nenhum curso.{' '}
              <Link to="/cursos" className="font-bold underline">
                Ver cursos
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
