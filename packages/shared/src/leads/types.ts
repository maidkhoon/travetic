export type QualificationTier = 'HIGH' | 'MEDIUM' | 'LOW' | 'UNQUALIFIED';

export interface QualificationResult {
  score: number;
  tier: QualificationTier;
  reasons: string[];
  isQualified: boolean;
}

export interface AgencyProfileForMatching {
  id: string;
  name: string;
  slug: string;
  status: string;
  is_verified: boolean;
  destinations_covered: string[];
  service_categories: string[];
  rating: number;
  reviews_count: number;
  min_budget: number;
  max_budget: number;
}

export interface AgencyMatchResult {
  organizationId: string;
  agencyName: string;
  matchScore: number;
  reasons: string[];
}

export interface TravellerEnquiryData {
  name?: string;
  phone?: string;
  email?: string;
  destination?: string;
  startingLocation?: string;
  travelStartDate?: string;
  travelEndDate?: string;
  durationDays?: number;
  adults?: number;
  children?: number;
  budget?: number | string;
  transportPreference?: string;
  accommodationPreference?: string;
  travelPreferences?: string[];
  notes?: string;
  consentGiven?: boolean;
  consentScope?: string;
}
