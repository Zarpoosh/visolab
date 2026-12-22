import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: '#2563eb', dark: '#1d4ed8' } },
      fontFamily: { sans: ['var(--font-inter)', 'sans-serif'] },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(88deg, rgba(0,221,237,0.7) 0%, rgba(87,117,199,0.79) 50%, rgba(114,52,191,0.81) 100%)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotateX(0deg) rotateY(0deg)' },
          '50%': { transform: 'translateY(-14px) rotateX(4deg) rotateY(-4deg)' },
        },
      },
      animation: { float: 'float 7s ease-in-out infinite' },
    },
  },
} satisfies Config;
