import { sql } from '@/lib/db';
import { getAgency, requireUser } from '@/lib/session';
import { btn, card, input } from '@/lib/ui';
import { createAgency } from './actions';

export const metadata = { title: 'Dashboard' };

export default async function Dashboard() {
  const user = await requireUser();
  const agency = await getAgency(user.id);

  const [{ plans }] = await sql`select count(*)::int as plans from itineraries where owner_id = ${user.id}`;
  const [{ mine }] = await sql`select count(*)::int as mine from enquiries where traveller_id = ${user.id}`;
  let stats: [string, string | number][] = [['Saved itineraries', plans], ['My trip requests', mine]];
  if (agency) {
    const [l] = await sql`select count(*)::int as total, count(*) filter (where stage = 'won')::int as won, count(*) filter (where stage not in ('won','lost'))::int as open from leads where org_id = ${agency.id}`;
    const [o] = await sql`select count(*)::int as open from enquiries where status = 'open'`;
    stats = [['Open leads', l.open], ['Won', l.won], ['Total leads', l.total], ['Open marketplace requests', o.open], ...stats];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold">Hello{user.name ? `, ${user.name}` : ''}</h1>
        <p className="mt-1 text-navy/70">{agency ? `Managing ${agency.name}` : 'Plan a trip, or register your agency to use the CRM and bid on trips.'}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className={card}><p className="text-sm text-navy/60">{k}</p><p className="mt-1 font-serif text-3xl font-bold">{v}</p></div>
        ))}
      </div>
      {!agency && (
        <form action={createAgency} className={`${card} max-w-lg space-y-3`}>
          <h2 className="font-serif text-xl font-bold">Register your travel agency</h2>
          <label className="block text-sm font-medium">Agency name<input name="name" required className={input} /></label>
          <label className="block text-sm font-medium">Destinations you cover (comma separated)<input name="destinations" placeholder="Manali, Shimla, Spiti" className={input} /></label>
          <button className={btn}>Create agency</button>
        </form>
      )}
    </div>
  );
}
