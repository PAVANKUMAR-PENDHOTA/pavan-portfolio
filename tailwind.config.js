/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        surface: '#111115',
        muted: '#52525B',
        indigoGrade: '#312E81',
        violetGrade: '#581C87',
        amberRoseGrade: '#9A3412',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'aurora-drift-1': {
          '0%, 100%': { transform: 'translate3d(0%, 0%, 0) scale(1)' },
          '50%': { transform: 'translate3d(6%, -4%, 0) scale(1.08)' },
        },
        'aurora-drift-2': {
          '0%, 100%': { transform: 'translate3d(0%, 0%, 0) scale(1.04)' },
          '50%': { transform: 'translate3d(-7%, 5%, 0) scale(0.96)' },
        },
        'aurora-drift-3': {
          '0%, 100%': { transform: 'translate3d(0%, 0%, 0) scale(1)' },
          '50%': { transform: 'translate3d(4%, 6%, 0) scale(1.06)' },
        },
      },
      animation: {
        'aurora-1': 'aurora-drift-1 22s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        'aurora-2': 'aurora-drift-2 26s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        'aurora-3': 'aurora-drift-3 30s cubic-bezier(0.16, 1, 0.3, 1) infinite',
      },
    },
  },
  plugins: [],
};
