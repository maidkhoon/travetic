const features = [
  ['AI trip planner', 'Day-by-day itineraries grounded in curated Himachal knowledge and your own supplier rates.'],
  ['Quotes in minutes', 'Decimal-accurate costing, taxes and margins. Share a proposal link or PDF.'],
  ['CRM & lead pipeline', 'Capture enquiries, move them from New to Won, never miss a follow-up.'],
  ['Supplier hub', 'Hotels, homestays, taxis and guides with your negotiated rates in one place.'],
  ['Bookings & payments', 'Track advances, balances and supplier payouts without spreadsheets.'],
  ['Two-sided marketplace', 'Travelers post trips, vetted agencies bid. Everyone sees a fair price.'],
];

const steps = [
  ['Tell us the trip', 'Dates, group, budget, vibe.'],
  ['Get a plan', 'AI drafts it; agencies refine and price it.'],
  ['Book with confidence', 'One quote, one payment trail, one team.'],
];

import { APP } from '@/lib/site';

const btn = 'rounded-full px-6 py-3 font-semibold';

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-24">
        <img src="/logo.webp" alt="Travetic.com" className="mx-auto mb-10 h-56 w-auto sm:h-72" />
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-gold">Built in the Himalayas</p>
        <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">
          The AI operating system for <span className="text-teal">travel businesses</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-navy/70">
          Plan, quote, book and get paid from one place. For independent agencies and the travelers who want a trip planned properly.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`${APP}/auth/sign-up`} className={`${btn} bg-navy text-white hover:bg-navy/90`}>Plan my trip</a>
          <a href={`${APP}/auth/sign-up`} className={`${btn} border border-gold text-gold hover:bg-gold/10`}>I&apos;m an agency</a>
        </div>
      </section>

      <section id="features" className="bg-[#faf7f0] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center font-serif text-3xl font-bold">Everything a travel business runs on</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-gold/30 bg-white p-6">
                <h3 className="font-semibold text-teal">{t}</h3>
                <p className="mt-2 text-sm text-navy/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="text-center font-serif text-3xl font-bold">How it works</h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="font-serif text-4xl font-bold text-gold">{i + 1}</span>
              <h3 className="mt-2 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-navy/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-navy px-5 py-24 text-center text-white">
        <h2 className="font-serif text-3xl font-bold">Ready to run your agency on Travetic?</h2>
        <p className="mt-4 text-white/70">Join early access, or talk to us about onboarding your team.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`${APP}/auth/sign-up`} className={`${btn} bg-gold text-white hover:bg-gold/90`}>Create your free account</a>
          <a href="/pricing" className={`${btn} border border-white/30 hover:bg-white/10`}>See pricing</a>
        </div>
      </section>
    </main>
  );
}
