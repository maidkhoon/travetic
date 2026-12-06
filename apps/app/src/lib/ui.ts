export const input = 'mt-1 w-full rounded-lg border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-teal';
export const btn = 'rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white hover:bg-navy/90';
export const btnGhost = 'rounded-full border border-navy/20 px-4 py-2 text-sm font-semibold hover:bg-navy/5';
export const card = 'rounded-2xl border border-navy/10 bg-white p-5';
export const inr = (n: unknown) => (n == null ? '—' : '₹' + Number(n).toLocaleString('en-IN'));
