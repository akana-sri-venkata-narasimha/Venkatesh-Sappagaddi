/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFBF5',
          100: '#FFF5E6',
          200: '#FFECD1',
          300: '#FFE2BB',
          400: '#FFD8A6',
          500: '#FFCE91',
        },
      },
    },
  },
  plugins: [],
};
