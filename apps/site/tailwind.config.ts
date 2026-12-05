import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { alpine: { 50: '#ecfdf5', 500: '#10b981', 600: '#059669', 900: '#064e3b' }, himalaya: { 500: '#0ea5e9' } } } },
} satisfies Config;
