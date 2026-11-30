/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emerald: {
          50: '#EAF3EE',
          100: '#D7E7DD',
          200: '#B5D2C1',
          300: '#8CB69E',
          400: '#5F9879',
          500: '#347A58',
          600: '#1E6345',
          700: '#0F4F3A',
          800: '#0A3828',
          900: '#06261B',
          950: '#03150E',
        },
        gold: {
          50: '#FBF7E8',
          100: '#F5EAC2',
          200: '#EAD58A',
          300: '#DFC45F',
          400: '#D9B747',
          500: '#D4AF37',
          600: '#B88A1B',
          700: '#916A13',
          800: '#72520F',
          900: '#5B410D',
          950: '#352506',
        },
        charcoal: {
          50: '#F8FAF8',
          100: '#F1F4F1',
          200: '#DDE5DF',
          300: '#C4D0C7',
          400: '#91A197',
          500: '#65766B',
          600: '#46574D',
          700: '#2E4036',
          800: '#182420',
          900: '#0F1714',
          950: '#080D0B',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        floating: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}
