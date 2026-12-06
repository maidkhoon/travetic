'use server';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { getAgency, requireUser } from '@/lib/session';

export async function createAgency(formData: FormData) {
  const user = await requireUser();
  const name = String(formData.get('name') ?? '').trim();
  if (name.length < 2 || name.length > 100) return;
  if (await getAgency(user.id)) redirect('/dashboard');
  const destinations = String(formData.get('destinations') ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const [org] = await sql`insert into organizations (name, destinations) values (${name}, ${destinations}) returning id`;
  await sql`insert into memberships (org_id, user_id, role) values (${org.id}, ${user.id}, 'owner')`;
  redirect('/dashboard');
}
