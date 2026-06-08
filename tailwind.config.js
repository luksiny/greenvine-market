/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ['class', '.dark-mode'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        green: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A', 
          700: '#15803D', 
          800: '#0C642B',
          900: '#064E24',
        },
        lime: {
          50: '#F7FEE7',
          100: '#ECFCC9',
          500: '#84CC16',
          600: '#65A30D',
        },
      },
    },
  },
  plugins: [],
}
