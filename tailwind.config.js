/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0D0D0B',
        surface: '#1A1916',
        accent: '#C8832A',
        'accent-dim': '#A06520',
        'text-primary': '#F0EDE8',
        'text-muted': '#9B9890',
        border: '#2E2C28',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
