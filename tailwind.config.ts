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
        paper: '#FCFBF9',
        sand: '#EFEDE9',
        stone: '#DEDAD3',
        card: '#F7F6F3',
        ink: '#242424',
        'ink-2': '#484646',
        'warm-muted': '#5E5B59',
        forest: { DEFAULT: '#075143', hover: '#05443A', deep: '#03261F', mint: '#D5E9E2' },
        tangerine: { DEFAULT: '#FF924F', hover: '#F57F36' },
      },
      borderRadius: {
        card: '4px',
      },
      fontFamily: {
        'bebas': ['var(--font-bebas)', 'Bebas Neue', 'sans-serif'],
        'sans': ['var(--font-sans)', 'Schibsted Grotesk', 'system-ui', 'sans-serif'],
        'mono': ['var(--font-mono)', 'JetBrains Mono', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
  safelist: [
    'font-bebas',
    'font-sans',
  ],
};
export default config;
