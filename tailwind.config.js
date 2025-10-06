/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.ejs", "./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        'airline-blue': '#003366',
        'airline-light-blue': '#0066CC',
        'airline-gold': '#FFD700',
        'airline-gray': '#F5F5F5'
      }
    },
  },
  plugins: [],
}