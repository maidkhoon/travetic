'use server';
import { revalidatePath } from 'next/cache';
import { sql } from '@/lib/db';
import { getAgency, requireUser } from '@/lib/session';

const clean = (v: FormDataEntryValue | null, max = 500) => {
  const s = String(v ?? '').trim().slice(0, max);
  return s || null;
};

export async function postEnquiry(formData: FormData) {
  const user = await requireUser();
  const name = clean(formData.get('name'), 120);
  const destination = clean(formData.get('destination'), 120);
  if (!name || !destination) return;
  const days = Math.max(1, Math.min(30, Number(formData.get('days')) || 3));
  const travellers = Math.max(1, Math.min(100, Number(formData.get('travellers')) || 2));
  const budget = Number(formData.get('budget'));
  await sql`insert into enquiries (traveller_id, name, phone, email, destination, start_date, days, travellers, budget, notes)
    values (${user.id}, ${name}, ${clean(formData.get('phone'), 20)}, ${clean(formData.get('email'), 120) ?? user.email}, ${destination},
    ${clean(formData.get('start_date'), 10)}, ${days}, ${travellers}, ${budget > 0 ? budget : null}, ${clean(formData.get('notes'), 2000)})`;
  revalidatePath('/marketplace');
}

export async function placeBid(formData: FormData) {
  const user = await requireUser();
  const agency = await getAgency(user.id);
  if (!agency) return;
  const amount = Number(formData.get('amount'));
  if (!(amount > 0)) return;
  // Only on open requests from other people; a re-bid updates the amount while still pending.
  await sql`insert into bids (enquiry_id, org_id, amount, message)
    select id, ${agency.id}, ${amount}, ${clean(formData.get('message'), 1000)} from enquiries
    where id = ${String(formData.get('enquiry_id'))} and status = 'open' and traveller_id <> ${user.id}
    on conflict (enquiry_id, org_id) do update set amount = excluded.amount, message = excluded.message
    where bids.status = 'submitted'`;
  revalidatePath('/marketplace');
}

export async function acceptBid(formData: FormData) {
  const user = await requireUser();
  const bidId = String(formData.get('bid_id'));
  const [bid] = await sql`select b.id, b.enquiry_id from bids b join enquiries e on e.id = b.enquiry_id
    where b.id = ${bidId} and e.traveller_id = ${user.id} and e.status = 'open'`;
  if (!bid) return;
  await sql.transaction([
    sql`update bids set status = case when id = ${bid.id} then 'accepted' else 'rejected' end where enquiry_id = ${bid.enquiry_id}`,
    sql`update enquiries set status = 'closed' where id = ${bid.enquiry_id}`,
  ]);
  revalidatePath('/marketplace');
}
