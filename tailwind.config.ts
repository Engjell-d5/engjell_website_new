import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Swiss Modernist (17 Dec 2026): white, panel grey, ink and one signal
      // red. The old names stay so every page follows without a rewrite:
      // "forest" and "tangerine" are now the signal red, "sand" the panel.
      colors: {
        paper: '#FFFFFF',
        sand: '#F4F4F5',
        stone: '#D4D4D8',
        card: '#F4F4F5',
        ink: '#111111',
        'ink-2': '#3F3F46',
        'warm-muted': '#52525B',
        signal: { DEFAULT: '#D12C20', hover: '#B0241A' },
        forest: { DEFAULT: '#D12C20', hover: '#B0241A', mint: '#D4D4D8' },
        tangerine: { DEFAULT: '#D12C20', hover: '#B0241A' },
      },
      borderRadius: {
        card: '0px',
      },
      fontFamily: {
        'bebas': ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
        'sans': ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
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
