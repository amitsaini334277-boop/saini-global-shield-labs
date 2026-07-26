
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#06b6d4',
          dark: '#0891b2',
        },
        dark: {
          DEFAULT: '#0f172a',
          light: '#1e293b',
        }
      },
      boxShadow: {
        'glow': '0 0 15px rgba(6, 182, 212, 0.5)',
        'glow-lg': '0 0 25px rgba(6, 182, 212, 0.7)',
      },
    },
  },
  plugins: [],
}
  