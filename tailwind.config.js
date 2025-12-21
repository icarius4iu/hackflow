/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#275af1',
        'background-light': '#f6f6f8',
        'background-dark': '#101522',
        'surface-dark': '#1a1d24',
        'surface-darker': '#15181e',
        'surface-lighter': '#282c39',
        'card-dark': '#1a202e',
        'card-light': '#ffffff',
        'column-dark': '#161b22',
        'border-dark': '#282c39',
        'text-secondary': '#9ca3ba',
      },
      fontFamily: {
        'display': ['Inter', 'sans-serif']
      },
      borderRadius: {
        'DEFAULT': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        'full': '9999px'
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
