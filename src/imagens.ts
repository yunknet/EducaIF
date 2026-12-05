import web from './assets/imagens/web.svg'
import logica from './assets/imagens/logica.svg'
import banco from './assets/imagens/banco.svg'
import design from './assets/imagens/design.svg'
import ingles from './assets/imagens/ingles.svg'
import empreendedorismo from './assets/imagens/empreendedorismo.svg'
import estudante from './assets/imagens/estudante.svg'

// imagem de cada curso (pelo slug)
const imagensCursos: Record<string, string> = {
  'desenvolvimento-web': web,
  'logica-de-programacao': logica,
  'banco-de-dados': banco,
  'design-de-interfaces': design,
  'ingles-instrumental': ingles,
  empreendedorismo: empreendedorismo,
}

export function imagemDoCurso(slug: string) {
  return imagensCursos[slug] || estudante
}
