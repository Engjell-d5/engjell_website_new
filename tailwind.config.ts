import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Forest & Paper (docs/redesign-2026-12/brand/tokens.css). Prefer the
      // semantic var(--ink) / var(--text) / var(--muted) inside sections that
      // can sit on forest; these fixed names are for paper-only places.
      colors: {
        paper: '#F6F4EE',
        sand: '#ECE8E0',
        stone: '#DBD5CA',
        card: '#FAF8F4',
        ink: '#1A1813',
        'ink-2': '#4A463E',
        'warm-muted': '#5C574D',
        forest: { DEFAULT: '#1E6B4F', hover: '#175A42', deep: '#0D261C', mint: '#D3E6DC' },
      },
      borderRadius: {
        card: '4px',
      },
      fontFamily: {
        'bebas': ['var(--font-bebas)', 'Bebas Neue', 'sans-serif'],
        'montserrat': ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
        'mono': ['var(--font-mono)', 'JetBrains Mono', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
  safelist: [
    'font-bebas',
    'font-montserrat',
  ],
};
export default config;
