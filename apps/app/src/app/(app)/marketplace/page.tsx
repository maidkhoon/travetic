import { sql } from '@/lib/db';
import { getAgency, requireUser } from '@/lib/session';
import { btn, card, inr, input } from '@/lib/ui';
import { acceptBid, placeBid, postEnquiry } from './actions';

export const metadata = { title: 'Marketplace' };

export default async function Marketplace() {
  const user = await requireUser();
  const agency = await getAgency(user.id);

  const mine = await sql`select id, destination, start_date, days, travellers, budget, status from enquiries where traveller_id = ${user.id} order by created_at desc`;
  const ids = mine.map((m) => m.id);
  const bids = ids.length
    ? await sql`select b.id, b.enquiry_id, b.amount, b.message, b.status, o.name as agency from bids b join organizations o on o.id = b.org_id where b.enquiry_id = any(${ids}::uuid[]) order by b.amount asc`
    : [];

  const open = agency
    ? await sql`select e.id, e.destination, e.start_date, e.days, e.travellers, e.budget, e.notes, b.amount as my_amount, b.message as my_message, b.status as my_status
        from enquiries e left join bids b on b.enquiry_id = e.id and b.org_id = ${agency.id}
        where e.status = 'open' and e.traveller_id <> ${user.id} order by e.created_at desc limit 50`
    : [];
  const won = agency
    ? await sql`select e.name, e.phone, e.email, e.destination, e.days, b.amount from bids b join enquiries e on e.id = b.enquiry_id where b.org_id = ${agency.id} and b.status = 'accepted' order by b.created_at desc`
    : [];

  return (
    <div className="space-y-10">
      <h1 className="font-serif text-3xl font-bold">Marketplace</h1>

      <section className="grid gap-8 lg:grid-cols-2">
        <form action={postEnquiry} className={`${card} space-y-3`}>
          <h2 className="font-serif text-xl font-bold">Post a trip request</h2>
          <p className="text-sm text-navy/60">Agencies bid on your trip. Your contact details stay hidden until you accept a bid.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">Your name<input name="name" required defaultValue={user.name ?? ''} className={input} /></label>
            <label className="text-sm font-medium">Phone<input name="phone" type="tel" className={input} /></label>
            <label className="text-sm font-medium">Destination<input name="destination" required placeholder="Spiti Valley" className={input} /></label>
            <label className="text-sm font-medium">Start date<input name="start_date" type="date" className={input} /></label>
            <label className="text-sm font-medium">Days<input name="days" type="number" min={1} max={30} defaultValue={5} className={input} /></label>
            <label className="text-sm font-medium">Travellers<input name="travellers" type="number" min={1} defaultValue={2} className={input} /></label>
            <label className="text-sm font-medium sm:col-span-2">Budget (₹, total)<input name="budget" type="number" min={0} className={input} /></label>
            <label className="text-sm font-medium sm:col-span-2">Notes<input name="notes" className={input} /></label>
          </div>
          <button className={btn}>Post request</button>
        </form>

        <div>
          <h2 className="font-serif text-xl font-bold">My requests</h2>
          <div className="mt-4 space-y-4">
            {mine.map((m) => (
              <div key={m.id} className={card}>
                <p className="font-semibold">{m.destination} · {m.days} days · {m.travellers} travellers</p>
                <p className="text-sm text-navy/60">Budget {inr(m.budget)} · {m.status}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {bids.filter((b) => b.enquiry_id === m.id).map((b) => (
                    <li key={b.id} className="flex items-center justify-between gap-3 rounded-lg bg-[#faf7f0] p-2">
                      <span><b>{b.agency}</b> — {inr(b.amount)}{b.message ? ` · ${b.message}` : ''} <i className="text-gold">{b.status}</i></span>
                      {m.status === 'open' && (
                        <form action={acceptBid}><input type="hidden" name="bid_id" value={b.id} /><button className={btn}>Accept</button></form>
                      )}
                    </li>
                  ))}
                  {!bids.some((b) => b.enquiry_id === m.id) && <li className="text-navy/50">No bids yet.</li>}
                </ul>
              </div>
            ))}
            {mine.length === 0 && <p className="text-navy/50">You have not posted any requests.</p>}
          </div>
        </div>
      </section>

      {agency && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold">Open requests — bid as {agency.name}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {open.map((o) => (
              <div key={o.id} className={card}>
                <p className="font-semibold">{o.destination} · {o.days} days · {o.travellers} travellers</p>
                <p className="text-sm text-navy/60">Budget {inr(o.budget)}{o.start_date ? ` · from ${new Date(o.start_date).toLocaleDateString('en-IN')}` : ''}</p>
                {o.notes && <p className="mt-1 text-sm">{o.notes}</p>}
                <form action={placeBid} className="mt-3 flex flex-wrap gap-2">
                  <input type="hidden" name="enquiry_id" value={o.id} />
                  <input name="amount" type="number" min={1} required defaultValue={o.my_amount ?? ''} placeholder="Your price ₹" className={`${input} w-32`} />
                  <input name="message" defaultValue={o.my_message ?? ''} placeholder="Short pitch" className={`${input} flex-1`} />
                  <button className={btn}>{o.my_amount ? 'Update bid' : 'Place bid'}</button>
                </form>
              </div>
            ))}
            {open.length === 0 && <p className="text-navy/50">No open requests right now.</p>}
          </div>

          <h2 className="pt-4 font-serif text-2xl font-bold">Won trips</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {won.map((w, i) => (
              <div key={i} className={card}>
                <p className="font-semibold">{w.name} · {w.destination} · {w.days} days</p>
                <p className="text-sm text-navy/60">{inr(w.amount)} · {w.phone ?? '—'} · {w.email ?? '—'}</p>
              </div>
            ))}
            {won.length === 0 && <p className="text-navy/50">No accepted bids yet.</p>}
          </div>
        </section>
      )}
    </div>
  );
}
