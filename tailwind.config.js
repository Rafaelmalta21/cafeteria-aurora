/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Café Aurora palette
        creme: {
          50: '#FFFDF8',
          100: '#FFF4E5',
          200: '#FCE8CC',
          300: '#F8D7A0',
          400: '#F2C06E',
          500: '#EBA343',
        },
        terracota: {
          50: '#FDF0ED',
          100: '#F9E0DB',
          200: '#F1C0B6',
          300: '#E59480',
          400: '#D66B50',
          500: '#C74A2E',
          600: '#A83D26',
          700: '#873120',
        },
        verde: {
          50: '#F0F7F0',
          100: '#DCEFD8',
          200: '#BADFB2',
          300: '#8FC786',
          400: '#65A85A',
          500: '#4A8C3E',
          600: '#3D7032',
          700: '#325629',
        },
        marrom: {
          50: '#F5F0EB',
          100: '#E8DDD6',
          200: '#D1B8AA',
          300: '#B58D7A',
          400: '#9B6B56',
          500: '#85523D',
          600: '#6E4332',
          700: '#583629',
          800: '#472D22',
          900: '#3A271E',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}