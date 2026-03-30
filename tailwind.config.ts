import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
        sans: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#faf8f4',
        cream: '#f0ece3',
        ink: {
          DEFAULT: '#0f0e0d',
          2: '#3d3c3a',
          3: '#7a7874',
        },
        accent: {
          DEFAULT: '#c94f1e',
          hover: '#a83d12',
          light: '#fff3ef',
        },
        brand: {
          green: '#1b6c3e',
          'green-light': '#d4edde',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease both',
        'pulse-dot': 'pulseDot 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.4)', opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
export default config
