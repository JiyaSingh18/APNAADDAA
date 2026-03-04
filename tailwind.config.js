/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'system-ui', 'sans-serif'],
        serifDisplay: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        nightStart: '#020617',
        nightMid: '#0B132B',
        nightEnd: '#1C2541',
        nightText: '#F8FAFC',
        nightTextSoft: '#CBD5F5',
        moonLight: '#C7D2FE',
        amberSoft: '#FFD166',
        beigeMuted: '#c6b8a2',
        goldSoft: '#f5d7a1',
      },
      boxShadow: {
        'glow-amber': '0 0 40px rgba(255, 209, 102, 0.25)',
      },
      backgroundImage: {
        'film-grain':
          'radial-gradient(circle at 0 0, rgba(255,255,255,0.04) 0, transparent 50%), radial-gradient(circle at 100% 100%, rgba(255,255,255,0.03) 0, transparent 50%)',
      },
    },
  },
  plugins: [],
}
