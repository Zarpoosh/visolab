import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { brand: { DEFAULT: '#2563eb', dark: '#1d4ed8' } }, fontFamily: { sans: ['var(--font-inter)', 'sans-serif'] } } },
} satisfies Config;
