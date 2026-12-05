import type { QualificationResult, QualificationTier, TravellerEnquiryData } from './types';
import { isValidIndianMobile } from './normalization';

/**
 * Transparent Rule-Based Lead Qualification Engine
 * 
 * Scores enquiries from 0 to 100 based on verified intent, contact validity,
 * budget feasibility, and itinerary clarity.
 */
export function qualifyTravellerEnquiry(input: Partial<TravellerEnquiryData>): QualificationResult {
  let score = 0;
  const reasons: string[] = [];

  // 1. Contact Information Verification (Max 25 pts)
  const phone = input.phone || '';
  if (isValidIndianMobile(phone)) {
    score += 15;
    reasons.push('Valid 10-digit Indian mobile format verified');
  } else {
    reasons.push('Suspicious or non-standard mobile phone number');
  }

  const email = (input.email || '').trim();
  if (email && email.includes('@') && email.includes('.')) {
    score += 10;
    reasons.push('Deliverable customer email address provided');
  }

  // 2. Destination & Circuit Clarity (Max 20 pts)
  const destination = (input.destination || '').trim();
  if (destination.length >= 3) {
    score += 15;
    reasons.push(`Target destination defined: "${destination}"`);
  }

  const startingLocation = (input.startingLocation || '').trim();
  if (startingLocation.length >= 2) {
    score += 5;
    reasons.push(`Pickup hub specified: "${startingLocation}"`);
  }

  // 3. Travel Schedule & Dates (Max 20 pts)
  const duration = Number(input.durationDays) || 0;
  if (duration >= 2 && duration <= 21) {
    score += 10;
    reasons.push(`Realistic trip duration: ${duration} days`);
  }

  const startDate = (input.travelStartDate || '').trim();
  if (startDate) {
    const travelDate = new Date(startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!isNaN(travelDate.getTime()) && travelDate >= today) {
      score += 10;
      reasons.push(`Definite travel date provided (${startDate})`);
    } else {
      reasons.push('Travel start date is in the past or invalid');
    }
  } else {
    score += 5;
    reasons.push('Flexible travel dates requested');
  }

  // 4. Budget Feasibility & Per-Pax Allocation (Max 25 pts)
  const budget = Number(input.budget) || 0;
  const adults = Number(input.adults) || 1;
  const children = Number(input.children) || 0;
  const totalPax = Math.max(1, adults + children * 0.5);

  if (budget >= 10000) {
    score += 10;
    const perPaxPerDay = duration > 0 ? budget / (totalPax * duration) : 0;

    if (perPaxPerDay >= 2500) {
      score += 15;
      reasons.push(`High commercial feasibility: ₹${Math.round(perPaxPerDay)}/pax/day`);
    } else if (perPaxPerDay >= 1500) {
      score += 10;
      reasons.push(`Standard budget feasibility: ₹${Math.round(perPaxPerDay)}/pax/day`);
    } else {
      reasons.push(`Tight budget ratio (₹${Math.round(perPaxPerDay)}/pax/day) for mountain circuits`);
    }
  } else {
    reasons.push('Enquiry budget is below standard commercial operator thresholds');
  }

  // 5. Customer Intent & Specific Preferences (Max 10 pts)
  let intentScore = 0;
  if (input.transportPreference && input.transportPreference !== 'Flexible') {
    intentScore += 4;
  }
  if (input.accommodationPreference && input.accommodationPreference !== 'Flexible') {
    intentScore += 3;
  }
  if (input.notes && input.notes.trim().length > 10) {
    intentScore += 3;
    reasons.push('Custom itinerary requirements and notes specified');
  }
  score += Math.min(10, intentScore);

  // Normalize score between 0 and 100
  const finalScore = Math.max(0, Math.min(100, score));

  // Determine Tier
  let tier: QualificationTier;
  if (finalScore >= 80) {
    tier = 'HIGH';
  } else if (finalScore >= 60) {
    tier = 'MEDIUM';
  } else if (finalScore >= 40) {
    tier = 'LOW';
  } else {
    tier = 'UNQUALIFIED';
  }

  const isQualified = finalScore >= 50 && isValidIndianMobile(phone);

  return {
    score: finalScore,
    tier,
    reasons,
    isQualified,
  };
}
