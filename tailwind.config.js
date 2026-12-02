/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fff8f0',
        beige: { 100: '#f8ecdd', 200: '#f0dcc6', 300: '#e4c7a8' },
        blush: { 50: '#fff1f4', 100: '#ffe3ea', 200: '#fdc9d6', 300: '#f9a8bd', 400: '#f27d9c' },
        rose: { 500: '#e0475b', 600: '#c93a50', 700: '#a82c42' },
        gold: { 300: '#f0c3b0', 400: '#e2a48c', 500: '#c98770', 600: '#a96a57' },
        cocoa: { 600: '#7a4a3a', 700: '#5e382c', 800: '#452a21' },
      },
      fontFamily: {
        script: ['"Playpen Sans"', 'Comfortaa', 'cursive'],
        display: ['Comfortaa', '"Playpen Sans"', 'ui-rounded', 'sans-serif'],
        body: ['Manrope', 'Comfortaa', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(201,135,112,0.35)',
        glow: '0 0 0 4px rgba(249,168,189,0.25), 0 14px 34px -10px rgba(224,71,91,0.45)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        drift: {
          '0%,100%': { transform: 'translate(0,0) rotate(-6deg)' },
          '50%': { transform: 'translate(6px,-18px) rotate(6deg)' },
        },
        twinkle: {
          '0%,100%': { opacity: '0.3', transform: 'scale(0.7) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.15) rotate(20deg)' },
        },
        beat: {
          '0%,100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.18)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.85) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        zzz: {
          '0%': { opacity: '0', transform: 'translate(0,0) scale(0.6)' },
          '30%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translate(14px,-30px) scale(1.2)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translate(0,0) scale(0.4) rotate(0deg)' },
          '10%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translate(var(--dx), var(--dy)) scale(1) rotate(var(--rot))' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        drift: 'drift 7s ease-in-out infinite',
        twinkle: 'twinkle 2.6s ease-in-out infinite',
        beat: 'beat 1.6s ease-in-out infinite',
        pop: 'pop 0.45s cubic-bezier(.2,.9,.3,1.2) both',
        zzz: 'zzz 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
