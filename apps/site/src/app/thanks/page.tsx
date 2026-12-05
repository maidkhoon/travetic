import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Thank you', robots: { index: false } };

export default function Thanks() {
  return (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold">Thank you!</h1>
      <p className="mt-4 text-navy/70">We have your message and will reply within a day.</p>
      <a href="/" className="mt-8 inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white">Back home</a>
    </main>
  );
}
