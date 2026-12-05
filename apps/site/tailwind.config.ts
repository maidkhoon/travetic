import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { navy: '#0b2239', gold: '#9a7b3c', teal: '#1a6f7d' } } },
} satisfies Config;
