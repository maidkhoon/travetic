import { requireUser, getAgency } from '@/lib/session';
import SignOut from '@/components/SignOut';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const agency = await getAgency(user.id);
  const links = [
    ['/dashboard', 'Dashboard'],
    ...(agency ? [['/crm', 'CRM']] : []),
    ['/planner', 'AI Planner'],
    ['/marketplace', 'Marketplace'],
  ];
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-navy/10 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <a href="/dashboard" className="flex items-center gap-2">
            <img src="/icon.webp" alt="" className="h-9 w-9" />
            <span className="font-serif text-xl font-bold">Travetic</span>
          </a>
          <div className="flex gap-5 text-sm text-navy/80">
            {links.map(([h, l]) => <a key={h} href={h} className="hover:text-navy">{l}</a>)}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-navy/60 sm:inline">{agency ? agency.name : user.email}</span>
            <SignOut />
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
    </>
  );
}
