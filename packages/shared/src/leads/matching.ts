import type { AgencyProfileForMatching, AgencyMatchResult, TravellerEnquiryData } from './types';

/**
 * Deterministic Agency Matching Engine
 * 
 * Strict criteria:
 * - Only verified (is_verified = true) and active (status = 'active') agencies.
 * - Organic scoring based on destination coverage, budget compatibility, rating, and categories.
 * - Targets top 3 to 5 matching agencies.
 * - Zero paid placement bias.
 */
export function matchAgenciesForEnquiry(
  enquiry: Partial<TravellerEnquiryData>,
  agencies: AgencyProfileForMatching[],
  options: { minMatches?: number; maxMatches?: number } = {}
): AgencyMatchResult[] {
  const maxMatches = options.maxMatches ?? 5;
  const targetDestination = (enquiry.destination || '').toLowerCase().trim();
  const enquiryBudget = Number(enquiry.budget) || 0;

  // 1. Strict Eligibility Filter (Eliminate unverified or inactive agencies)
  const eligibleAgencies = agencies.filter((agency) => {
    if (!agency.is_verified) return false;
    if (agency.status !== 'active') return false;
    return true;
  });

  if (eligibleAgencies.length === 0) {
    return [];
  }

  // 2. Score Each Eligible Agency
  const scoredAgencies: AgencyMatchResult[] = eligibleAgencies.map((agency) => {
    let score = 50; // Baseline for verified active operator
    const reasons: string[] = ['Verified Himachal travel operator'];

    // Destination Coverage Check (Max 30 pts)
    const coversDestination = agency.destinations_covered.some((d: string) => {
      const lower = d.toLowerCase();
      return (
        targetDestination.includes(lower) ||
        lower.includes(targetDestination) ||
        lower === 'all himachal' ||
        lower === 'himachal pradesh'
      );
    });

    if (coversDestination) {
      score += 30;
      reasons.push(`Direct regional specialist for ${enquiry.destination}`);
    } else {
      reasons.push(`Secondary circuit coverage`);
    }

    // Budget Compatibility Check (Max 15 pts)
    const minB = agency.min_budget || 0;
    const maxB = agency.max_budget || 1000000;
    if (enquiryBudget >= minB && enquiryBudget <= maxB) {
      score += 15;
      reasons.push(`Budget fit within agency operational range (₹${minB} - ₹${maxB})`);
    } else if (enquiryBudget < minB) {
      score -= 10;
      reasons.push(`Enquiry budget below agency standard floor`);
    }

    // Customer Service Rating Boost (Max 10 pts)
    const rating = Number(agency.rating) || 4.0;
    if (rating >= 4.8) {
      score += 10;
      reasons.push(`High customer satisfaction rating (${rating}★)`);
    } else if (rating >= 4.5) {
      score += 5;
      reasons.push(`Solid verified reviews track record (${rating}★)`);
    }

    // Normalize final score (0 to 100)
    const finalScore = Math.max(10, Math.min(100, score));

    return {
      organizationId: agency.id,
      agencyName: agency.name,
      matchScore: finalScore,
      reasons,
    };
  });

  // 3. Sort deterministically by matchScore descending, then by agencyName for stable ordering
  scoredAgencies.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return a.agencyName.localeCompare(b.agencyName);
  });

  // 4. Return top matches (up to maxMatches, target 3-5)
  return scoredAgencies.slice(0, maxMatches);
}
