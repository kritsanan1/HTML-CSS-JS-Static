
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        thai: {
          gold: '#FFD700',
          red: '#ED1C24',
          blue: '#241A6B',
          saffron: '#FF8C00',
          emerald: '#50C878'
        }
      },
      fontFamily: {
        'thai': ['Sarabun', 'sans-serif']
      }
    },
  },
  plugins: [],
}
