/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // CSS-variable-backed palette (supports Tailwind opacity modifiers)
        bg:        'rgb(var(--color-bg) / <alpha-value>)',
        'bg-card': 'rgb(var(--color-bg-card) / <alpha-value>)',
        'bg-darker':'rgb(var(--color-bg-darker) / <alpha-value>)',
        accent:    'rgb(var(--color-accent) / <alpha-value>)',
        fg:        'rgb(var(--color-fg) / <alpha-value>)',
        muted:     'rgb(var(--color-muted) / <alpha-value>)',
      },
      fontFamily: {
        main: ['Inter', 'sans-serif'],
        code: ['"Fira Code"', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '32px',
      },
    },
  },
  plugins: [],
}
