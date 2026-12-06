import { APP, EMAIL, PHONE, WHATSAPP } from '@/lib/site';

const links = [
  ['/#features', 'Features'],
  ['/pricing', 'Pricing'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-navy/10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="/" className="flex items-center gap-2">
          <img src="/icon.webp" alt="" className="h-10 w-10" />
          <span className="font-serif text-2xl font-bold">Travetic</span>
        </a>
        <div className="hidden gap-6 text-sm text-navy/70 md:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="hover:text-navy">{l}</a>)}
        </div>
        <div className="flex items-center gap-3"><a href={`${APP}/auth/sign-in`} className="hidden text-sm font-medium text-navy/80 hover:text-navy sm:inline">Sign in</a><a href={`${APP}/auth/sign-up`} className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy/90">Get started</a></div>
      </nav>
      <div className="flex justify-center gap-5 border-t border-navy/5 py-2 text-xs text-navy/70 md:hidden">
        {links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-[#faf7f0] px-5 py-10 text-sm text-navy/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:justify-between">
        <div>
          <p className="font-serif text-xl font-bold text-navy">Travetic</p>
          <p className="mt-1 max-w-xs">AI-powered operating system for travel businesses. Built in the Himalayas.</p>
        </div>
        <div className="space-y-1">
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></p>
          <p><a href={WHATSAPP}>WhatsApp us</a></p>
        </div>
        <div className="space-y-1">
          <p><a href="/pricing">Pricing</a></p>
          <p><a href="/about">About</a></p>
          <p><a href="/privacy">Privacy Policy</a></p>
          <p><a href="/terms">Terms</a></p>
        </div>
      </div>
      <p className="mt-8 text-center text-xs">© {new Date().getFullYear()} Travetic. All rights reserved.</p>
    </footer>
  );
}

export function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-serif text-4xl font-bold">{title}</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-navy/80 [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy [&_ul]:list-disc [&_ul]:pl-6">{children}</div>
    </main>
  );
}
