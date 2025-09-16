/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'digimon-dark': '#0f0f23',
        'digimon-purple': '#6366f1',
        'digimon-pink': '#ec4899',
        'digimon-blue': '#3b82f6',
      }
    },
  },
  plugins: [],
}
