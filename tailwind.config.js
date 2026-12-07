/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        negro: '#302622',
        marron: '#492e27',
        terracota: '#8a4939',
        beige: '#c29a6d',
        blanco: '#f0e1c9',
        bordo: '#7a303c',
        crema: '#faf3e6',
        'crema-focus': '#fffaf0',
        'tab-inactiva': '#ecdcc7',
        clausurado: '#f1e6d3',
        libre: '#3f7d4e',
        'ok-texto': '#2f6b3d',
      },
      fontFamily: {
        titulo: ['Cinzel_600SemiBold'],
        'titulo-bold': ['Cinzel_700Bold'],
        cuerpo: ['Lora_400Regular'],
        'cuerpo-italic': ['Lora_400Regular_Italic'],
        'cuerpo-medium': ['Lora_500Medium'],
        ui: ['Montserrat_400Regular'],
        'ui-medium': ['Montserrat_500Medium'],
        'ui-semibold': ['Montserrat_600SemiBold'],
      },
    },
  },
  plugins: [],
};