import { Link } from 'react-router-dom'
import logoBranca from '../assets/logo-vertical-white.png'
import logo from '../assets/logo-horizontal-color.png'

export default function Rodape() {
  return (
    <footer>
      <div className="bg-secondary-active py-12 text-white">
        <div className="container-site grid gap-10 md:grid-cols-3">
          <div>
            <img src={logoBranca} alt="EducaIF" className="mb-4 w-32" />
            <p className="text-xs">Nossa escola, educação para todos...</p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold">Fale conosco</h4>
            <div className="mb-6 flex gap-3">
              {['WhatsApp', 'E-mail', 'Telefone'].map((nome) => (
                <a key={nome} href="/sobre#contato" title={nome} className="flex h-10 w-10 items-center justify-center bg-white text-xl text-black">
                  ★
                </a>
              ))}
            </div>
            <h4 className="mb-3 text-sm font-bold">Siga nossas redes</h4>
            <div className="flex gap-2">
              {['Instagram', 'Facebook', 'YouTube', 'LinkedIn'].map((nome) => (
                <a key={nome} href="#" title={nome} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                  ★
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold">Links importantes</h4>
            <ul className="mb-6 list-disc pl-5 text-xs">
              <li><Link to="/cursos">Cursos</Link></li>
              <li><Link to="/sobre">Sobre</Link></li>
              <li><Link to="/login">Entrar</Link></li>
              <li><Link to="/cadastro/aluno">Cadastre-se</Link></li>
            </ul>
            <Link to="/sobre#contato" className="inline-flex items-center gap-2 rounded bg-primary px-4 py-1 text-xs text-white hover:bg-primary-hover">
              ★ Falar com suporte
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1 bg-light py-4">
        <img src={logo} alt="EducaIF" className="h-8" />
        <p className="text-[10px]">Todos os direitos reservados</p>
      </div>
    </footer>
  )
}
