/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}','./components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:'#f3f0ff',100:'#ebe5ff',200:'#d9ceff',
          300:'#bea6ff',400:'#9f75ff',500:'#843dff',
          600:'#7c3aed',700:'#6d28d9',800:'#5b21b6',900:'#4c1d95'
        }
      }
    }
  },
  plugins: []
}
