import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Pricing', description: 'Simple pricing for travelers and travel agencies on Travetic.' };

const plans = [
  ['Travelers', 'Free', ['Plan your trip with the AI planner', 'Post your trip and receive agency bids', 'Compare quotes side by side']],
  ['Agencies — Early access', 'Free while in early access', ['CRM and lead pipeline', 'Quotes and costing engine', 'Supplier hub and bookings', 'Direct onboarding support']],
  ['Agencies — Growth', 'Talk to us', ['Everything in early access', 'Team seats and roles', 'Priority support and custom setup']],
] as const;

export default function Pricing() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-center font-serif text-4xl font-bold">Simple, honest pricing</h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-navy/70">We are in early access. Founding agencies get in free and help shape the product.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map(([name, price, items]) => (
          <div key={name} className="flex flex-col rounded-2xl border border-gold/30 bg-white p-8">
            <h2 className="font-semibold text-teal">{name}</h2>
            <p className="mt-3 font-serif text-2xl font-bold">{price}</p>
            <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-sm text-navy/80">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            <a href="/contact" className="mt-8 rounded-full bg-navy px-5 py-3 text-center font-semibold text-white hover:bg-navy/90">Get in touch</a>
          </div>
        ))}
      </div>
    </main>
  );
}
