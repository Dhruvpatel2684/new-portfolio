/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: { 900: '#08080A', 850: '#0A0A0C', 800: '#0E0E11' },
        ember: { 300: '#FFB58A', 400: '#FF9A66', 500: '#FF7A3D', 600: '#E85A20' },
        cream: '#EDE6DA',
      },
    },
  },
  plugins: [],
};
