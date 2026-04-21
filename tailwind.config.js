/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        philgreen: {
          50: '#eef9f1',
          100: '#d8efde',
          200: '#b7e0c2',
          300: '#8ecc9f',
          400: '#60b676',
          500: '#329857',
          600: '#1b7c42',
          700: '#0f6634',
          800: '#0b4d27',
          900: '#08371c'
        }
      },
      boxShadow: {
        panel: '0 20px 60px rgba(16, 24, 40, 0.14)',
        soft: '0 10px 28px rgba(15, 102, 52, 0.12)'
      }
    },
  },
  plugins: [],
}
