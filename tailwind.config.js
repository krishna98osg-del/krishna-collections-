/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class', // toggled via a class on <html>, controlled by our ThemeContext
  theme: {
    extend: {
      colors: {
        // Krishna Collections luxury palette — locked design tokens for the whole site
        ivory: '#FAF6F0',
        blush: '#F2D9DD',
        gold: {
          DEFAULT: '#C9A227',
          light: '#E4C766',
          dark: '#8F7318',
        },
        warmblack: '#1B1512',
        maroon: '#6B0F1A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(27, 21, 18, 0.15)',
        gold: '0 8px 30px -8px rgba(201, 162, 39, 0.35)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E4C766 0%, #C9A227 50%, #8F7318 100%)',
      },
      keyframes: {
        unfurl: {
          '0%': { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', opacity: '0' },
          '100%': { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', opacity: '1' },
        },
        'unfurl-thin': {
          '0%': { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' },
          '100%': { clipPath: 'polygon(55% 0, 100% 0, 100% 100%, 25% 100%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        unfurl: 'unfurl 1.4s cubic-bezier(0.65,0,0.35,1) forwards',
        'unfurl-thin': 'unfurl-thin 1.4s cubic-bezier(0.65,0,0.35,1) forwards',
        fadeUp: 'fadeUp 0.8s ease-out forwards',
        shimmer: 'shimmer 1.6s infinite linear',
        spinSlow: 'spinSlow 1.1s linear infinite',
      },
    },
  },
  plugins: [],
}
