/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#DC2626',
          dark: '#B91C1C',
          light: '#EF4444',
        },
        surface: {
          white: '#FFFFFF',
          soft: '#FEF2F2',
          pale: '#FEE2E2',
          veryLight: '#FFF7F7',
        },
        text: {
          heading: '#1F2937',
          muted: '#6B7280',
        },
        line: '#E5E7EB',
      },
      keyframes: {
        flowRight: {
          '0%': { transform: 'translateX(-140px) scale(0.65)', opacity: '0.15' },
          '35%': { opacity: '1', transform: 'translateX(-20px) scale(1.08)' },
          '65%': { opacity: '1', transform: 'translateX(20px) scale(1.08)' },
          '100%': { transform: 'translateX(140px) scale(0.65)', opacity: '0.15' },
        },
        tickDraw: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
        popIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '70%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        rippleOut: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(1.45)', opacity: '0' },
        },
      },
      animation: {
        flowRight: 'flowRight 1.65s ease-in-out infinite',
        tickDraw: 'tickDraw 0.65s ease-out 0.25s forwards',
        popIn: 'popIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        fadeSlideUp: 'fadeSlideUp 0.4s ease-out forwards',
        rippleOut: 'rippleOut 1.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
