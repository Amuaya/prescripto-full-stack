/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns:{
        'auto':'repeat(auto-fill, minmax(200px, 1fr))'
      },
      colors:{
        primary: '#eda077ff',     // warm orange (your main action/button color)
    secondary: '#FFF4E5',   // soft warm cream
    accent: '#FDBA74',      // optional warm highlight
      }
    },
  },
  plugins: [],
}