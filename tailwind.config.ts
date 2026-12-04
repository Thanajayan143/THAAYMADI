import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { background:'hsl(var(--background))', foreground:'hsl(var(--foreground))', primary:'hsl(var(--primary))', muted:'hsl(var(--muted))', subtle:'hsl(var(--subtle))', rose:'hsl(var(--rose))', lavender:'hsl(var(--lavender))', aqua:'hsl(var(--aqua))', cream:'hsl(var(--cream))', border:'hsl(var(--border))', danger:'hsl(var(--danger))' },
    fontFamily: { sans:['Inter','Noto Sans Tamil','Noto Sans Malayalam','Noto Sans Devanagari','Noto Sans Telugu','Noto Sans Kannada','sans-serif'], display:['Noto Serif Tamil','Georgia','serif'] },
    boxShadow: { soft:'0 12px 48px hsl(171 30% 22% / .06)' }
  } }, plugins: []
} satisfies Config;
