/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'light-bg': '#f0f2f5',
        'dark-bg': '#0f172a',
        'light-card': 'rgba(255, 255, 255, 0.6)',
        'dark-card': 'rgba(23, 37, 62, 0.6)',
        'light-border': 'rgba(255, 255, 255, 0.3)',
        'dark-border': 'rgba(56, 73, 106, 0.5)',
        'light-text': '#0f172a',
        'dark-text': '#e2e8f0',
        'light-text-secondary': '#475569',
        'dark-text-secondary': '#94a3b8',
        'accent': '#3b82f6',
      },
      backdropBlur: {
        xl: '40px',
      },
    },
  },
  plugins: [],
}
