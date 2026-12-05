type Props = { src: string; alt?: string; className?: string }

export default function Imagem({ src, alt = '', className = '' }: Props) {
  return <img src={src} alt={alt} className={'w-full object-cover ' + className} />
}
