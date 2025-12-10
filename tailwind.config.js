/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0F0E0D',
        glass: 'rgba(255, 255, 255, 0.03)',
        gold: '#C9A76A',
        sand: '#BFB8AE',
        white: '#FFFFFF',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.2, 0.9, 0.2, 1)',
      },
      transitionDuration: {
        luxury: '360ms',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(201, 167, 106, 0.3)',
        'card-hover': '0 20px 40px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}