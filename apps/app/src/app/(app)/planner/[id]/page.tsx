import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import { requireUser } from '@/lib/session';
import { card, inr } from '@/lib/ui';
import type { Plan } from '@/lib/planner';

export default async function ItineraryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [row] = await sql`select content, source from itineraries where id = ${id} and owner_id = ${user.id}`;
  if (!row) notFound();
  const p = row.content as Plan & { _fallback_reason?: string };

  return (
    <div className="space-y-6">
      <a href="/planner" className="text-sm text-teal">← Back to planner</a>
      <div className={card}>
        <h1 className="font-serif text-3xl font-bold">{p.title}</h1>
        <p className="mt-1 text-xs uppercase tracking-wider text-gold">{row.source === 'ai' ? 'AI generated' : 'Himachal knowledge base'}</p>
        {p._fallback_reason && <p className="mt-2 text-xs text-red-600">AI unavailable: {p._fallback_reason}</p>}
        <p className="mt-4 text-navy/80">{p.overview}</p>
        <p className="mt-3 text-sm text-navy/70">Best season: {p.best_season} · Vehicle: {p.recommended_vehicle} · Estimated cost: {inr(p.estimated_cost_range.min)} – {inr(p.estimated_cost_range.max)}</p>
      </div>
      {p.days.map((d) => (
        <div key={d.day_number} className={card}>
          <h2 className="font-serif text-xl font-bold"><span className="text-gold">Day {d.day_number}</span> · {d.title}</h2>
          <p className="mt-2 text-sm text-navy/80">{d.description}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{d.activities.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="mt-3 text-xs text-navy/60">{d.accommodation_notes} · {d.transport_notes}{d.estimated_travel_time_hours ? ` · ~${d.estimated_travel_time_hours}h travel` : ''}</p>
        </div>
      ))}
      <div className={card}>
        <h2 className="font-serif text-xl font-bold">Travel tips</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{p.important_travel_tips.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  );
}
