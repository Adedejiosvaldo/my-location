/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zenith-red': '#cc0000', // Standard Zenith corporate red
        'zenith-dark': '#333333',
        'zenith-gray': '#f8f9fa',
      }
    },
  },
  plugins: [],
}
