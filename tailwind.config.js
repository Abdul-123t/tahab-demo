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
          light: '#0D1654',
          DEFAULT: '#050A30',
          dark: '#020418',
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
