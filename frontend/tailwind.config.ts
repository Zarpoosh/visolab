import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  // backgroundImage: {
  //   'brand-gradient':
  //     'linear-gradient(88deg, rgba(0,221,237,0.7) 0%, rgba(87,117,199,0.79) 50%, rgba(114,52,191,0.81) 100%)',
  // },
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#2563eb", dark: "#1d4ed8" } },
      fontFamily: { sans: ["var(--font-inter)", "sans-serif"] },
    },
  },
} satisfies Config;
