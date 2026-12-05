/** @type {import('tailwindcss').Config} */
// cores e fonte tiradas da guia de estilos do Figma
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        primary: '#F98012',
        'primary-hover': '#FC9C44',
        'primary-active': '#E86E00',
        secondary: '#0F6CBF',
        'secondary-hover': '#2B7FCB',
        'secondary-active': '#0A4A8A',
        danger: '#CF090D',
        sucess: '#09CF24',
        alert: '#FFCC00',
        titulo: '#000000',
        texto: '#2B2A2A',
        light: '#E7E7E7',
        cinza: '#D9D9D9',
        'cinza-escuro': '#7A7A7A',
      },
    },
  },
  plugins: [],
}
