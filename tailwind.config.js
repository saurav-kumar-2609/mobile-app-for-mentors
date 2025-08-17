/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#6366F1',
        accent: '#F59E0B',
        dark: {
          bg: '#1F2937',
          card: '#374151',
          text: '#F9FAFB',
        },
      },
    },
  },
  plugins: [],
}
