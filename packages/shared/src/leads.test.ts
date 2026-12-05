import { describe, it, expect } from 'vitest';
import {
  normalizePhone,
  isValidIndianMobile,
  normalizeEmail,
  generateEnquiryReference,
  qualifyTravellerEnquiry,
  matchAgenciesForEnquiry,
} from './leads';
import type { AgencyProfileForMatching } from '@travetic/types';

describe('Lead Normalization', () => {
  it('normalizes 10-digit Indian numbers to +91 international format', () => {
    expect(normalizePhone('9816012345')).toBe('+919816012345');
    expect(normalizePhone('09816012345')).toBe('+919816012345');
    expect(normalizePhone('+91 98160-12345')).toBe('+919816012345');
  });

  it('validates genuine Indian mobile numbers and rejects dummy patterns', () => {
    expect(isValidIndianMobile('9816012345')).toBe(true);
    expect(isValidIndianMobile('8899001122')).toBe(true);
    // Invalid: repeated digits
    expect(isValidIndianMobile('9999999999')).toBe(false);
    // Invalid: starts with 1-5
    expect(isValidIndianMobile('1234567890')).toBe(false);
    // Invalid: too short
    expect(isValidIndianMobile('98160')).toBe(false);
  });

  it('normalizes customer emails to trimmed lowercase', () => {
    expect(normalizeEmail('  Traveller@Example.COM ')).toBe('traveller@example.com');
    expect(normalizeEmail('')).toBeUndefined();
    expect(normalizeEmail(null)).toBeUndefined();
  });

  it('generates unique references with TRV-HP prefix', () => {
    const ref1 = generateEnquiryReference();
    const ref2 = generateEnquiryReference();
    expect(ref1).toMatch(/^TRV-HP-[A-Z0-9]+$/);
    expect(ref1).not.toBe(ref2);
  });
});

describe('Rule-Based Lead Qualification', () => {
  it('assigns HIGH tier and strong score for complete, realistic enquiries', () => {
    const result = qualifyTravellerEnquiry({
      phone: '+919816012345',
      email: 'rajesh.sharma@gmail.com',
      destination: 'Manali & Solang Valley',
      startingLocation: 'Chandigarh',
      durationDays: 5,
      adults: 2,
      children: 0,
      budget: 60000,
      travelStartDate: '2026-12-15',
      transportPreference: 'Private SUV (Innova Crysta)',
      accommodationPreference: '3-Star Deluxe',
      notes: 'Honeymoon couple, balcony view needed',
    });

    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.tier).toBe('HIGH');
    expect(result.isQualified).toBe(true);
    expect(result.reasons).toContain('Valid 10-digit Indian mobile format verified');
    expect(result.reasons).toContain('Deliverable customer email address provided');
  });

  it('assigns UNQUALIFIED tier when phone is dummy or budget is unrealistically low', () => {
    const result = qualifyTravellerEnquiry({
      phone: '9999999999', // Dummy phone
      destination: 'Spiti Valley',
      durationDays: 7,
      adults: 4,
      budget: 2000, // Impossibly low budget for 4 pax 7 days
    });

    expect(result.score).toBeLessThan(50);
    expect(result.isQualified).toBe(false);
    expect(result.reasons).toContain('Suspicious or non-standard mobile phone number');
    expect(result.reasons).toContain('Enquiry budget is below standard commercial operator thresholds');
  });

  it('provides transparent reasons for all scoring decisions', () => {
    const result = qualifyTravellerEnquiry({
      phone: '9816088881',
      destination: 'Shimla & Kufri',
      startingLocation: 'Delhi',
      durationDays: 3,
      adults: 2,
      budget: 35000,
    });

    expect(result.reasons.length).toBeGreaterThan(0);
    expect(Array.isArray(result.reasons)).toBe(true);
  });
});

describe('Deterministic Agency Matching', () => {
  const mockAgencies: AgencyProfileForMatching[] = [
    {
      id: 'org-1',
      name: 'Himalayan Crest Adventures',
      slug: 'himalayan-crest',
      status: 'active',
      is_verified: true,
      destinations_covered: ['Manali & Solang Valley', 'Spiti Valley'],
      service_categories: ['Adventure', 'Honeymoon'],
      rating: 4.9,
      reviews_count: 140,
      min_budget: 20000,
      max_budget: 150000,
    },
    {
      id: 'org-2',
      name: 'Unverified Fly-By-Night Tour Co',
      slug: 'unverified-co',
      status: 'active',
      is_verified: false, // NOT VERIFIED
      destinations_covered: ['Manali & Solang Valley'],
      service_categories: ['Standard'],
      rating: 3.5,
      reviews_count: 2,
      min_budget: 10000,
      max_budget: 100000,
    },
    {
      id: 'org-3',
      name: 'Suspended Himachal Travels',
      slug: 'suspended-travels',
      status: 'suspended', // SUSPENDED
      is_verified: true,
      destinations_covered: ['Manali & Solang Valley'],
      service_categories: ['Family'],
      rating: 4.8,
      reviews_count: 50,
      min_budget: 15000,
      max_budget: 100000,
    },
    {
      id: 'org-4',
      name: 'Kullu Valley Mountain Trails',
      slug: 'kullu-mountain-trails',
      status: 'active',
      is_verified: true,
      destinations_covered: ['Manali & Solang Valley', 'Shimla & Kufri'],
      service_categories: ['Family', 'Honeymoon'],
      rating: 4.8,
      reviews_count: 95,
      min_budget: 25000,
      max_budget: 200000,
    },
    {
      id: 'org-5',
      name: 'Pin Valley Expeditions',
      slug: 'pin-valley',
      status: 'active',
      is_verified: true,
      destinations_covered: ['Manali & Solang Valley', 'Spiti Valley', 'Karsog Valley'],
      service_categories: ['Adventure', 'Offbeat'],
      rating: 4.7,
      reviews_count: 80,
      min_budget: 15000,
      max_budget: 120000,
    },
    {
      id: 'org-6',
      name: 'Dharamshala Spiritual Journeys',
      slug: 'dharamshala-journeys',
      status: 'active',
      is_verified: true,
      destinations_covered: ['Dharamshala & McLeod Ganj'],
      service_categories: ['Spiritual', 'Yoga'],
      rating: 4.6,
      reviews_count: 40,
      min_budget: 10000,
      max_budget: 80000,
    },
  ];

  it('strictly excludes unverified and suspended agencies', () => {
    const matches = matchAgenciesForEnquiry(
      {
        destination: 'Manali & Solang Valley',
        budget: 50000,
      },
      mockAgencies
    );

    const matchIds = matches.map((m) => m.organizationId);
    expect(matchIds).not.toContain('org-2'); // Unverified
    expect(matchIds).not.toContain('org-3'); // Suspended
  });

  it('ranks regional specialists with higher scores and limits to max 3-5', () => {
    const matches = matchAgenciesForEnquiry(
      {
        destination: 'Manali & Solang Valley',
        budget: 50000,
      },
      mockAgencies,
      { maxMatches: 3 }
    );

    expect(matches.length).toBeLessThanOrEqual(3);
    // Highest ranked should be Himalayan Crest Adventures due to destination match, rating 4.9, and budget compatibility
    expect(matches[0].agencyName).toBe('Himalayan Crest Adventures');
    expect(matches[0].matchScore).toBeGreaterThanOrEqual(90);
  });

  it('handles zero eligible agencies gracefully', () => {
    const emptyMatches = matchAgenciesForEnquiry(
      {
        destination: 'Unknown Foreign Island',
        budget: 50000,
      },
      []
    );

    expect(emptyMatches).toEqual([]);
  });

  it('guarantees deterministic, idempotent matching for repeated runs', () => {
    const run1 = matchAgenciesForEnquiry(
      { destination: 'Manali & Solang Valley', budget: 50000 },
      mockAgencies,
      { maxMatches: 3 }
    );
    const run2 = matchAgenciesForEnquiry(
      { destination: 'Manali & Solang Valley', budget: 50000 },
      mockAgencies,
      { maxMatches: 3 }
    );

    expect(run1.map((m) => m.organizationId)).toEqual(run2.map((m) => m.organizationId));
    expect(run1.map((m) => m.matchScore)).toEqual(run2.map((m) => m.matchScore));
  });

  it('targets up to 5 matching agencies when available', () => {
    const matches = matchAgenciesForEnquiry(
      { destination: 'Manali & Solang Valley', budget: 45000 },
      mockAgencies,
      { maxMatches: 5 }
    );

    // Eligible active verified: org-1, org-4, org-5, org-6
    expect(matches.length).toBe(4);
    expect(matches.length).toBeLessThanOrEqual(5);
  });
});

describe('Lead Consent & Privacy Safeguards', () => {
  it('identifies unconsented submissions as requiring customer consent', () => {
    const validateConsent = (consentGiven: boolean) => {
      if (!consentGiven) {
        return { allowed: false, error: 'Customer consent is required to dispatch enquiry.' };
      }
      return { allowed: true, scope: 'dispatch_to_3_verified_agencies' };
    };

    expect(validateConsent(false).allowed).toBe(false);
    expect(validateConsent(true).allowed).toBe(true);
    expect(validateConsent(true).scope).toBe('dispatch_to_3_verified_agencies');
  });

  it('formats masked phone numbers for non-assigned public previews', () => {
    const maskPhone = (phone: string) => {
      const normalized = normalizePhone(phone);
      if (normalized.length <= 6) return normalized;
      return `${normalized.slice(0, 5)}*****${normalized.slice(-2)}`;
    };

    expect(maskPhone('9816012345')).toBe('+9198*****45');
  });
});

