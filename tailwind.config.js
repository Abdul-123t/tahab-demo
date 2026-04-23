/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          light: '#003366',
          DEFAULT: '#001F3F',
          dark: '#00152B',
        },
        gold: {
          light: '#D4AF37',
          DEFAULT: '#C5A059',
          dark: '#A68042',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
