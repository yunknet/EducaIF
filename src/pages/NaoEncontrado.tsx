import { Link } from 'react-router-dom'

export default function NaoEncontrado() {
  return (
    <section className="container-site py-24 text-center">
      <h1 className="text-4xl font-extrabold text-titulo">Página não encontrada</h1>
      <p className="mb-6 mt-3">O endereço que você tentou abrir não existe.</p>
      <Link to="/" className="botao">
        Voltar para a Home
      </Link>
    </section>
  )
}
