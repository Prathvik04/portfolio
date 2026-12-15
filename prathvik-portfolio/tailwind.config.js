export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#0a0e14', panel: '#121823', line: '#222c3b', accent: '#7fe0c8', muted: '#9aa7b8' },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
