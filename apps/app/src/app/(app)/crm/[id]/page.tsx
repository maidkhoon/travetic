import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import { requireAgency, requireUser } from '@/lib/session';
import { btn, card, inr, input } from '@/lib/ui';
import { addNote } from '../actions';

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  const agency = await requireAgency(user.id);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [lead] = await sql`select * from leads where id = ${id} and org_id = ${agency.id}`;
  if (!lead) notFound();
  const notes = await sql`select body, created_at from lead_activities where lead_id = ${id} and org_id = ${agency.id} order by created_at desc`;

  return (
    <div className="space-y-6">
      <a href="/crm" className="text-sm text-teal">← Back to pipeline</a>
      <div className={card}>
        <h1 className="font-serif text-3xl font-bold">{lead.name}</h1>
        <p className="mt-1 text-sm uppercase tracking-wider text-gold">{lead.stage}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="text-navy/60">Phone</dt><dd>{lead.phone ?? '—'}</dd></div>
          <div><dt className="text-navy/60">Email</dt><dd>{lead.email ?? '—'}</dd></div>
          <div><dt className="text-navy/60">Destination</dt><dd>{lead.destination ?? '—'}</dd></div>
          <div><dt className="text-navy/60">Travellers</dt><dd>{lead.travellers}</dd></div>
          <div><dt className="text-navy/60">Budget</dt><dd>{inr(lead.budget)}</dd></div>
          <div><dt className="text-navy/60">Source</dt><dd>{lead.source}</dd></div>
        </dl>
        {lead.notes && <p className="mt-4 text-sm text-navy/80">{lead.notes}</p>}
      </div>

      <div className={card}>
        <h2 className="font-serif text-xl font-bold">Timeline</h2>
        <form action={addNote} className="mt-3 flex gap-2">
          <input type="hidden" name="id" value={id} />
          <input name="body" required placeholder="Log a call, quote sent, follow-up…" className={input} />
          <button className={btn}>Add</button>
        </form>
        <ul className="mt-4 space-y-3 text-sm">
          {notes.map((n, i) => (
            <li key={i} className="border-l-2 border-gold pl-3">
              <p>{n.body}</p>
              <p className="text-xs text-navy/50">{new Date(n.created_at).toLocaleString('en-IN')}</p>
            </li>
          ))}
          {notes.length === 0 && <li className="text-navy/50">No activity yet.</li>}
        </ul>
      </div>
    </div>
  );
}
