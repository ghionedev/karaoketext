/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        hc: {
          bg: '#000000',
          text: '#FFFF00',
          accent: '#00FFFF',
          border: '#FFFF00',
          muted: '#888800'
        },
        sepia: {
          bg: '#F4ECD8',
          card: '#EADFC9',
          text: '#30231D',
          border: '#D3C4A5',
          accent: '#8C5A2B'
        },
        mint: {
          bg: '#E8F5E9',
          card: '#D0E7D2',
          text: '#1B3B2B',
          border: '#B2D8B7',
          accent: '#2E7D32'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
        dyslexic: ['OpenDyslexic', 'Comic Sans MS', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
