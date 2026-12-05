const APP = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.travetic.com';
const CONTACT = 'mailto:hello@travetic.com';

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

const btn = 'rounded-full px-6 py-3 font-semibold';

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-navy/10 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-2"><img src="/icon.webp" alt="" className="h-10 w-10" /><span className="font-serif text-2xl font-bold">Travetic</span></a>
          <div className="hidden gap-6 text-sm text-navy/70 sm:flex">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#contact">Contact</a>
          </div>
          <a href={APP} className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy/90">Open app</a>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28">
          <img src="/logo.webp" alt="Travetic.com" className="mx-auto mb-10 h-56 w-auto sm:h-72" />
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-gold">Built in the Himalayas</p>
          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">
            The AI operating system for <span className="text-teal">travel businesses</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-navy/70">
            Plan, quote, book and get paid from one place. For independent agencies and the travelers who want a trip planned properly.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`${APP}/plan`} className={`${btn} bg-navy text-white hover:bg-navy/90`}>Plan my trip</a>
            <a href={`${APP}/register`} className={`${btn} border border-gold text-gold hover:bg-gold/10`}>I&apos;m an agency</a>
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

        <section id="how" className="mx-auto max-w-5xl px-5 py-20">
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

        <section id="contact" className="bg-navy px-5 py-24 text-center text-white">
          <h2 className="font-serif text-3xl font-bold">Ready to run your agency on Travetic?</h2>
          <p className="mt-4 text-white/70">Start free, or talk to us about onboarding your team.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`${APP}/register`} className={`${btn} bg-gold text-white hover:bg-gold/90`}>Get started</a>
            <a href={CONTACT} className={`${btn} border border-white/30 hover:bg-white/10`}>Email us</a>
          </div>
        </section>
      </main>

      <footer className="px-5 py-8 text-center text-sm text-navy/60">
        © {new Date().getFullYear()} Travetic. All rights reserved.
      </footer>
    </>
  );
}
