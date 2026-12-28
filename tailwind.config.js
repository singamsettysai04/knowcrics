/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        stadium: {
          void: '#04070D',
          charcoal: '#0B111A',
          navy: '#0F1726',
          surface: '#141E30',
          pitch: '#00FF87',
          emerald: '#10B981',
          gold: '#F5C451',
          silver: '#CBD5E1',
          crimson: '#EF4444',
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'stadium-radial':
          'radial-gradient(ellipse at 50% 0%, rgba(0, 255, 135, 0.12) 0%, rgba(15, 23, 38, 0.4) 45%, rgba(4, 7, 13, 1) 100%)',
        'gold-radial':
          'radial-gradient(ellipse at 50% 0%, rgba(245, 196, 81, 0.12) 0%, rgba(4, 7, 13, 0) 70%)',
      },
      boxShadow: {
        'glow-green': '0 0 30px rgba(0, 255, 135, 0.22)',
        'glow-gold': '0 0 30px rgba(245, 196, 81, 0.22)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
