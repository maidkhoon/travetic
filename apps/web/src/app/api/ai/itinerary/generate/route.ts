import { NextResponse } from 'next/server';
import { aiItineraryInputSchema, structuredItineraryOutputSchema } from '@travetic/schemas';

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

    const {
      destination,
      startingLocation,
      durationDays,
      adultsCount,
      childrenCount,
      transportPreference,
      accommodationPreference,
      travelInterests,
      specialRequirements,
    } = parsed.data;

    const nvidiaApiKey = process.env.NVIDIA_API_KEY;
    const nvidiaModel = process.env.NVIDIA_MODEL || 'minimaxai/minimax-m3.1-flash';

    // 1. Try Live NVIDIA AI Generation if API key is provided
    if (nvidiaApiKey) {
      try {
        const prompt = `You are an expert travel planner for Himachal Pradesh, India.
Generate a realistic, mountain-accurate ${durationDays}-day travel itinerary for ${destination}.
Trip Parameters:
- Starting Point: ${startingLocation}
- Destination: ${destination}
- Duration: ${durationDays} Days / ${durationDays - 1} Nights
- Travelers: ${adultsCount} Adults, ${childrenCount} Children
- Transport Mode: ${transportPreference}
- Accommodation Tier: ${accommodationPreference}
- Interests: ${travelInterests?.join(', ') || 'Scenic Views, Local Culture'}
${specialRequirements ? `- Special Requirements: ${specialRequirements}` : ''}

CRITICAL RULES FOR HIMACHAL PRADESH:
- Account for realistic mountain ghat road speeds (25-35 km/h).
- Provide realistic transit hours between Chandigarh/Delhi and mountain valleys.
- For Day 1, include arrival, scenic check-in, and relaxation.
- For the final day, allow buffer transit hours for flights/trains.

Return ONLY a valid JSON object without markdown fences, matching this structure:
{
  "title": "${durationDays}-Day Curated ${destination} Journey",
  "destination": "${destination}",
  "duration_days": ${durationDays},
  "overview": "Engaging overview of the route and valley highlights",
  "best_season": "e.g. October to June",
  "recommended_vehicle": "${transportPreference}",
  "estimated_cost_range": { "min": ${durationDays * 7500 * adultsCount}, "max": ${durationDays * 11000 * adultsCount}, "currency": "INR" },
  "days": [
    {
      "day_number": 1,
      "title": "Day 1 Title",
      "description": "Detailed mountain-accurate day description",
      "activities": ["Activity 1", "Activity 2", "Activity 3"],
      "accommodation_notes": "Hotel tier notes",
      "transport_notes": "Transit route notes",
      "estimated_travel_time_hours": 6.5
    }
  ],
  "important_travel_tips": ["Tip 1", "Tip 2", "Tip 3"]
}`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 90000); // 90s timeout for deep reasoning models

        const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            Authorization: `Bearer ${nvidiaApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: nvidiaModel,
            messages: [
              {
                role: 'system',
                content:
                  'You are a professional travel operating system API. Output ONLY valid raw JSON without markdown formatting or code blocks.',
              },
              { role: 'user', content: prompt },
            ],
            max_tokens: 4096,
            temperature: 0.3,
          }),
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const aiData = await response.json();
          const rawContent = aiData.choices?.[0]?.message?.content;

          if (rawContent) {
            const cleaned = rawContent
              .replace(/^```json\s*/i, '')
              .replace(/^```\s*/i, '')
              .replace(/\s*```$/i, '')
              .trim();

            const parsedAiJson = JSON.parse(cleaned);
            const validatedAi = structuredItineraryOutputSchema.safeParse(parsedAiJson);

            if (validatedAi.success) {
              return NextResponse.json({
                success: true,
                data: validatedAi.data,
                meta: {
                  provider: 'nvidia',
                  model: nvidiaModel,
                },
              });
            }
          }
        }
      } catch (aiErr: any) {
        console.warn('NVIDIA AI Live Generation fell back to deterministic Himachal KB:', aiErr?.message);
      }
    }

    // 2. Deterministic Himachal Knowledge Base Fallback Generator
    const fallbackOutput = {
      title: `${durationDays}-Day Curated ${destination} Experience`,
      destination,
      duration_days: durationDays,
      overview: `A customized mountain journey through ${destination}, balancing scenic transit, heritage sites, and local culture. Accommodating ${adultsCount} Adults and ${childrenCount} Children with ${transportPreference}.`,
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
      data: fallbackOutput,
      meta: {
        provider: 'himachal_knowledge_base',
      },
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
