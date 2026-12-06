import { redirect } from 'next/navigation';
import { auth } from './auth/server';
import { sql, type Row } from './db';

export type User = { id: string; name?: string | null; email: string };

export async function requireUser(): Promise<User> {
  const { data } = await auth.getSession();
  if (!data?.user) redirect('/auth/sign-in');
  return data.user as User;
}

export async function getAgency(userId: string): Promise<Row | undefined> {
  const rows = await sql`select o.id, o.name, m.role from memberships m join organizations o on o.id = m.org_id where m.user_id = ${userId} limit 1`;
  return rows[0];
}

/** Every agency query must be scoped by the org_id returned here. */
export async function requireAgency(userId: string): Promise<Row> {
  const agency = await getAgency(userId);
  if (!agency) redirect('/dashboard');
  return agency;
}
