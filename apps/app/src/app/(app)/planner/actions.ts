'use server';
import { redirect } from 'next/navigation';
import { aiItineraryInputSchema } from '@travetic/schemas';
import { sql } from '@/lib/db';
import { generatePlan } from '@/lib/planner';
import { getAgency, requireUser } from '@/lib/session';

export async function createPlan(formData: FormData) {
  const user = await requireUser();
  const parsed = aiItineraryInputSchema.safeParse({
    startingLocation: String(formData.get('startingLocation') || 'Chandigarh'),
    destination: String(formData.get('destination') ?? ''),
    durationDays: Number(formData.get('durationDays')) || 4,
    adultsCount: Number(formData.get('adultsCount')) || 2,
    childrenCount: Number(formData.get('childrenCount')) || 0,
    transportPreference: String(formData.get('transportPreference') || 'Private Sedan'),
    accommodationPreference: String(formData.get('accommodationPreference') || '3-Star Deluxe'),
    travelInterests: String(formData.get('interests') || 'Scenic Views, Sightseeing').split(',').map((s) => s.trim()).filter(Boolean),
    specialRequirements: String(formData.get('specialRequirements') || '') || undefined,
  });
  if (!parsed.success) redirect('/planner?error=1');

  const { plan, source, reason } = await generatePlan(parsed.data);
  const agency = await getAgency(user.id);
  const [row] = await sql`insert into itineraries (owner_id, org_id, title, destination, days, content, source)
    values (${user.id}, ${agency?.id ?? null}, ${plan.title}, ${plan.destination}, ${plan.duration_days}, ${JSON.stringify(reason ? { ...plan, _fallback_reason: reason } : plan)}::jsonb, ${source}) returning id`;
  redirect(`/planner/${row.id}`);
}
