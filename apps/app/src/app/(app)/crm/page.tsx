import { sql } from '@/lib/db';
import { requireAgency, requireUser } from '@/lib/session';
import { btn, card, inr, input } from '@/lib/ui';
import { addLead, moveLead } from './actions';

export const metadata = { title: 'CRM' };
const STAGES = ['new', 'contacted', 'qualified', 'quoted', 'won', 'lost'];

export default async function Crm() {
  const user = await requireUser();
  const agency = await requireAgency(user.id);
  const leads = await sql`select id, name, phone, destination, budget, stage, travel_start from leads where org_id = ${agency.id} order by created_at desc`;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl font-bold">CRM &amp; lead pipeline</h1>
        <span className="text-sm text-navy/60">{leads.length} leads</span>
      </div>

      <details className={card}>
        <summary className="cursor-pointer font-semibold text-teal">+ Add a lead</summary>
        <form action={addLead} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-sm font-medium">Name<input name="name" required className={input} /></label>
          <label className="text-sm font-medium">Phone<input name="phone" type="tel" className={input} /></label>
          <label className="text-sm font-medium">Email<input name="email" type="email" className={input} /></label>
          <label className="text-sm font-medium">Destination<input name="destination" className={input} /></label>
          <label className="text-sm font-medium">Travel start<input name="travel_start" type="date" className={input} /></label>
          <label className="text-sm font-medium">Travellers<input name="travellers" type="number" min={1} defaultValue={2} className={input} /></label>
          <label className="text-sm font-medium">Budget (₹)<input name="budget" type="number" min={0} className={input} /></label>
          <label className="text-sm font-medium sm:col-span-2">Notes<input name="notes" className={input} /></label>
          <div className="sm:col-span-3"><button className={btn}>Save lead</button></div>
        </form>
      </details>

      <div className="grid gap-4 overflow-x-auto md:grid-cols-3 xl:grid-cols-6">
        {STAGES.map((stage) => {
          const col = leads.filter((l) => l.stage === stage);
          return (
            <section key={stage} className="min-w-[220px]">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-gold">{stage} · {col.length}</h2>
              <div className="space-y-3">
                {col.map((l) => (
                  <div key={l.id} className="rounded-xl border border-navy/10 bg-white p-3 text-sm">
                    <a href={`/crm/${l.id}`} className="font-semibold text-navy hover:text-teal">{l.name}</a>
                    <p className="text-navy/60">{l.destination ?? 'No destination'}</p>
                    <p className="text-navy/60">{inr(l.budget)}{l.phone ? ` · ${l.phone}` : ''}</p>
                    <form action={moveLead} className="mt-2 flex gap-1">
                      <input type="hidden" name="id" value={l.id} />
                      <select name="stage" defaultValue={l.stage} className="w-full rounded border border-navy/20 px-1 py-1 text-xs">
                        {STAGES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                      <button className="rounded bg-navy px-2 text-xs text-white">Move</button>
                    </form>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
