import { aiItineraryInputSchema, structuredItineraryOutputSchema } from '@travetic/schemas';
import type { z } from 'zod';

export type PlanInput = z.infer<typeof aiItineraryInputSchema>;
export type Plan = z.infer<typeof structuredItineraryOutputSchema>;

/** Live NVIDIA generation when a key is set; otherwise (or on any failure) the deterministic Himachal fallback. */
export async function generatePlan(input: PlanInput): Promise<{ plan: Plan; source: 'ai' | 'fallback'; reason?: string }> {
  const key = process.env.NVIDIA_API_KEY;
  let reason = 'NVIDIA_API_KEY is not set';
  if (key) {
    try {
      return { plan: await callNvidia(input, key), source: 'ai' };
    } catch (e) {
      reason = (e as Error).message.slice(0, 300);
      console.warn('AI generation failed, using fallback:', reason);
    }
  }
  return { plan: fallback(input), source: 'fallback', reason };
}

async function callNvidia(i: PlanInput, key: string): Promise<Plan> {
  const model = process.env.NVIDIA_MODEL || 'minimaxai/minimax-m3.1-flash';
  const prompt = `You are an expert travel planner for Himachal Pradesh, India.
Generate a realistic ${i.durationDays}-day itinerary for ${i.destination}, starting from ${i.startingLocation}.
Travelers: ${i.adultsCount} adults, ${i.childrenCount} children. Transport: ${i.transportPreference}. Stay: ${i.accommodationPreference}.
Interests: ${i.travelInterests.join(', ')}. ${i.specialRequirements ? `Special: ${i.specialRequirements}.` : ''}
Use realistic mountain road speeds (25-35 km/h) and buffer time for passes.
Be concise: each day description max 2 sentences, exactly 3 activities per day, 3 travel tips, no extra commentary or reasoning text.
Return ONLY raw JSON: {"title":string,"destination":string,"duration_days":number,"overview":string,"best_season":string,"recommended_vehicle":string,"estimated_cost_range":{"min":number,"max":number,"currency":"INR"},"days":[{"day_number":number,"title":string,"description":string,"activities":string[],"accommodation_notes":string,"transport_notes":string,"estimated_travel_time_hours":number}],"important_travel_tips":string[]}`;
  const res = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
    method: 'POST',
    signal: AbortSignal.timeout(100_000),
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: 'You are a travel planning API. Output ONLY valid raw JSON, no markdown.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 3000,
      temperature: 0.2,
    }),
  });
  if (!res.ok) throw new Error(`NVIDIA HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const raw: string | undefined = (await res.json()).choices?.[0]?.message?.content;
  if (!raw) throw new Error('NVIDIA returned no content');
  const text = raw.replace(/<think>[\s\S]*?<\/think>/gi, '');
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end < start) throw new Error('No JSON in response: ' + text.slice(0, 120));
  const parsed = structuredItineraryOutputSchema.safeParse(JSON.parse(text.slice(start, end + 1)));
  if (!parsed.success) throw new Error('Schema mismatch: ' + JSON.stringify(parsed.error.issues[0]).slice(0, 200));
  return parsed.data;
}

function fallback(i: PlanInput): Plan {
  const n = i.durationDays;
  return {
    title: `${n}-Day Curated ${i.destination} Experience`,
    destination: i.destination,
    duration_days: n,
    overview: `A customised mountain journey through ${i.destination} balancing scenic drives, heritage and local food for ${i.adultsCount} adults and ${i.childrenCount} children, travelling by ${i.transportPreference}.`,
    best_season: 'October to June',
    recommended_vehicle: i.transportPreference,
    estimated_cost_range: { min: n * 8500 * i.adultsCount, max: n * 11500 * i.adultsCount, currency: 'INR' },
    days: Array.from({ length: n }, (_, d) => ({
      day_number: d + 1,
      title: d === 0 ? `Arrival & scenic transit to ${i.destination}` : d === n - 1 && n > 1 ? 'Souvenirs & return departure' : `Exploring ${i.destination}: day ${d + 1}`,
      description: `Highlights, viewpoints and authentic local cuisine around ${i.destination}.`,
      activities: ['Morning sightseeing and photo stops', 'Traditional lunch at a local restaurant', 'Evening walk and market visit'],
      accommodation_notes: `${i.accommodationPreference}, preferably with a mountain view`,
      transport_notes: `Dedicated driver, ${i.transportPreference}`,
      estimated_travel_time_hours: d === 0 || d === n - 1 ? 7 : 3.5,
    })),
    important_travel_tips: [
      'Carry warm layers even in summer evenings.',
      'Keep a valid photo ID (Aadhaar/Passport) for checkpoints.',
      'Keep buffer hours for high passes such as Rohtang and Jalori.',
    ],
  };
}
