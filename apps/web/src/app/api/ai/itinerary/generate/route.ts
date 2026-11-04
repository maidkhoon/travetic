import { NextResponse } from 'next/server';
import { aiItineraryInputSchema } from '@travetic/schemas';

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parsed = aiItineraryInputSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_FAILED',
            message: 'Invalid travel itinerary parameters',
            details: parsed.error.format(),
          },
        },
        { status: 400 }
      );
    }

    const { destination, durationDays, adultsCount, childrenCount, transportPreference, accommodationPreference } = parsed.data;

    // Structured AI Response conforming to schema
    const structuredOutput = {
      title: `${durationDays}-Day Curated ${destination} Experience`,
      destination,
      duration_days: durationDays,
      overview: `A customized high-mountain journey through ${destination}, balancing scenic transit, heritage sites, and local culture. Accommodating ${adultsCount} Adults and ${childrenCount} Children with ${transportPreference}.`,
      best_season: 'October to June',
      recommended_vehicle: transportPreference,
      estimated_cost_range: {
        min: durationDays * 8500 * adultsCount,
        max: durationDays * 11500 * adultsCount,
        currency: 'INR' as const,
      },
      days: Array.from({ length: durationDays }, (_, i) => ({
        day_number: i + 1,
        title:
          i === 0
            ? `Arrival & Scenic Transit to ${destination}`
            : i === durationDays - 1
            ? `Farewell Himachali Souvenirs & Return Departure`
            : `Exploring Key Attractions & Circuit Day ${i + 1}`,
        description: `Scheduled exploration of key highlights, regional viewpoints, and authentic cuisine around ${destination}.`,
        activities: [
          `Morning sightseeing and scenic photography stop`,
          `Traditional lunch at verified local restaurant`,
          `Evening leisure walk and local market exploration`,
        ],
        accommodation_notes: `${accommodationPreference} with mountain facing view`,
        transport_notes: `Dedicated driver with ${transportPreference}`,
        estimated_travel_time_hours: i === 0 || i === durationDays - 1 ? 7.0 : 3.5,
      })),
      important_travel_tips: [
        'Keep warm thermals and jackets even during summer evenings.',
        'Carry valid Government Photo IDs (Aadhaar/Passport) for mountain transit permits.',
        'Keep buffer travel hours for high mountain passes (Rohtang/Jalori).',
      ],
    };

    return NextResponse.json({
      success: true,
      data: structuredOutput,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'AI_GENERATION_FAILED',
          message: error.message || 'Internal AI generator error',
        },
      },
      { status: 500 }
    );
  }
}
