// imagem de exemplo igual a do Figma (montanhas e sol)
export default function Imagem({ className = '' }: { className?: string }) {
  return (
    <div className={'relative overflow-hidden bg-cinza ' + className}>
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <polygon points="30,240 150,70 270,240" fill="#7A7A7A" />
        <polygon points="190,240 270,120 350,240" fill="#7A7A7A" />
        <circle cx="320" cy="60" r="38" fill="#7A7A7A" />
      </svg>
    </div>
  )
}
