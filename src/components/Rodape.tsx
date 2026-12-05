import { Link } from 'react-router-dom'
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn, FaHeadset } from 'react-icons/fa'
import logoBranca from '../assets/logo-vertical-white.png'
import logo from '../assets/logo-horizontal-color.png'
import { useUsuario } from './UsuarioContexto'

const contatos = [
  { nome: 'WhatsApp', icone: <FaWhatsapp /> },
  { nome: 'E-mail', icone: <FaEnvelope /> },
  { nome: 'Telefone', icone: <FaPhoneAlt /> },
]

// so para mostrar as redes, nao tem link
const redes = [
  { nome: 'Instagram', icone: <FaInstagram /> },
  { nome: 'Facebook', icone: <FaFacebookF /> },
  { nome: 'YouTube', icone: <FaYoutube /> },
  { nome: 'LinkedIn', icone: <FaLinkedinIn /> },
]

export default function Rodape() {
  const { usuario } = useUsuario()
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
              {contatos.map((c) => (
                <Link key={c.nome} to="/sobre#contato" title={c.nome} className="flex h-10 w-10 items-center justify-center bg-white text-xl text-secondary hover:bg-primary hover:text-white">
                  {c.icone}
                </Link>
              ))}
            </div>
            <h4 className="mb-3 text-sm font-bold">Siga nossas redes</h4>
            <div className="flex gap-2">
              {redes.map((r) => (
                <span key={r.nome} title={r.nome} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-secondary">
                  {r.icone}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold">Links importantes</h4>
            <ul className="mb-6 list-disc pl-5 text-xs">
              <li><Link to="/cursos">Cursos</Link></li>
              <li><Link to="/sobre">Sobre</Link></li>
              {usuario ? (
                <li><Link to="/painel">Meu painel</Link></li>
              ) : (
                <>
                  <li><Link to="/login">Entrar</Link></li>
                  <li><Link to="/cadastro/aluno">Cadastre-se</Link></li>
                </>
              )}
            </ul>
            <Link to="/sobre#contato" className="inline-flex items-center gap-2 rounded bg-primary px-4 py-1 text-xs text-white hover:bg-primary-hover">
              <FaHeadset /> Falar com suporte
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
