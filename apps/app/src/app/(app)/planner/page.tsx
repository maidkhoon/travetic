import { sql } from '@/lib/db';
import { requireUser } from '@/lib/session';
import { card, input } from '@/lib/ui';
import SubmitButton from '@/components/SubmitButton';
import { createPlan } from './actions';

export const metadata = { title: 'AI Planner' };
const transports = ['Private Sedan', 'Private SUV (Innova/Crysta)', 'Tempo Traveller', 'Self-Drive', 'Bus/Volvo'];
const stays = ['Standard Homestay', '3-Star Deluxe', '4-Star Luxury', 'Boutique Heritage Resort'];

export default async function Planner({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await requireUser();
  const { error } = await searchParams;
  const saved = await sql`select id, title, destination, days, source, created_at from itineraries where owner_id = ${user.id} order by created_at desc limit 20`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <form action={createPlan} className={`${card} space-y-3`}>
        <h1 className="font-serif text-3xl font-bold">AI trip planner</h1>
        {error && <p role="alert" className="text-sm text-red-600">Please check the details and try again.</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium">Starting from<input name="startingLocation" defaultValue="Chandigarh" className={input} /></label>
          <label className="text-sm font-medium">Destination<input name="destination" required placeholder="Manali" className={input} /></label>
          <label className="text-sm font-medium">Days<input name="durationDays" type="number" min={1} max={20} defaultValue={4} className={input} /></label>
          <label className="text-sm font-medium">Adults<input name="adultsCount" type="number" min={1} defaultValue={2} className={input} /></label>
          <label className="text-sm font-medium">Children<input name="childrenCount" type="number" min={0} defaultValue={0} className={input} /></label>
          <label className="text-sm font-medium">Transport<select name="transportPreference" className={input}>{transports.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="text-sm font-medium sm:col-span-2">Stay<select name="accommodationPreference" defaultValue="3-Star Deluxe" className={input}>{stays.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="text-sm font-medium sm:col-span-2">Interests (comma separated)<input name="interests" defaultValue="Scenic Views, Sightseeing" className={input} /></label>
          <label className="text-sm font-medium sm:col-span-2">Special requirements<input name="specialRequirements" className={input} /></label>
        </div>
        <SubmitButton pending="Generating… this can take up to 2 minutes">Generate itinerary</SubmitButton>
      </form>

      <section>
        <h2 className="font-serif text-2xl font-bold">Saved itineraries</h2>
        <ul className="mt-4 space-y-3">
          {saved.map((s) => (
            <li key={s.id} className={card}>
              <a href={`/planner/${s.id}`} className="font-semibold text-teal">{s.title}</a>
              <p className="text-sm text-navy/60">{s.destination} · {s.days} days · {s.source === 'ai' ? 'AI generated' : 'Knowledge base'}</p>
            </li>
          ))}
          {saved.length === 0 && <li className="text-navy/50">Nothing saved yet. Generate your first plan.</li>}
        </ul>
      </section>
    </div>
  );
}
