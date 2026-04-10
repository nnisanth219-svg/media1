/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          DEFAULT: '#4F46E5',
          dark: '#3730A3',
          light: '#6366F1',
        },
        teal: {
          DEFAULT: '#14B8A6',
          dark: '#0D9488',
          light: '#2DD4BF',
        },
        midnight: {
          DEFAULT: '#0F172A',
          mid: '#1E293B',
          light: '#334155',
        },
        slate: {
          DEFAULT: '#94A3B8',
          dim: '#64748B',
          faint: '#475569',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '8xl':  ['6rem',   { lineHeight: '1' }],
        '9xl':  ['7rem',   { lineHeight: '1' }],
        '10xl': ['8.5rem', { lineHeight: '0.92' }],
      },
      backgroundImage: {
        'indigo-radial': 'radial-gradient(ellipse at top left, rgba(79,70,229,0.25) 0%, transparent 60%)',
        'teal-radial': 'radial-gradient(ellipse at center, rgba(20,184,166,0.12) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};