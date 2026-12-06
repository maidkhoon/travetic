'use server';
import { revalidatePath } from 'next/cache';
import { sql } from '@/lib/db';
import { requireAgency, requireUser } from '@/lib/session';

const STAGE_LIST = ['new', 'contacted', 'qualified', 'quoted', 'won', 'lost'];

const clean = (v: FormDataEntryValue | null, max = 500) => {
  const s = String(v ?? '').trim().slice(0, max);
  return s || null;
};

export async function addLead(formData: FormData) {
  const user = await requireUser();
  const agency = await requireAgency(user.id);
  const name = clean(formData.get('name'), 120);
  if (!name) return;
  const budget = Number(formData.get('budget'));
  const travellers = Math.max(1, Math.min(100, Number(formData.get('travellers')) || 1));
  await sql`insert into leads (org_id, name, phone, email, destination, travel_start, travellers, budget, notes, created_by)
    values (${agency.id}, ${name}, ${clean(formData.get('phone'), 20)}, ${clean(formData.get('email'), 120)}, ${clean(formData.get('destination'), 120)},
    ${clean(formData.get('travel_start'), 10)}, ${travellers}, ${budget > 0 ? budget : null}, ${clean(formData.get('notes'), 2000)}, ${user.id})`;
  revalidatePath('/crm');
}

export async function moveLead(formData: FormData) {
  const user = await requireUser();
  const agency = await requireAgency(user.id);
  const stage = String(formData.get('stage'));
  if (!STAGE_LIST.includes(stage)) return;
  await sql`update leads set stage = ${stage} where id = ${String(formData.get('id'))} and org_id = ${agency.id}`;
  revalidatePath('/crm');
  revalidatePath(`/crm/${String(formData.get('id'))}`);
}

export async function addNote(formData: FormData) {
  const user = await requireUser();
  const agency = await requireAgency(user.id);
  const id = String(formData.get('id'));
  const body = clean(formData.get('body'), 2000);
  if (!body) return;
  await sql`insert into lead_activities (lead_id, org_id, user_id, body)
    select id, org_id, ${user.id}, ${body} from leads where id = ${id} and org_id = ${agency.id}`;
  revalidatePath(`/crm/${id}`);
}
