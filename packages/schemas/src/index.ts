import { z } from 'zod';

// Customer & CRM Schemas
export const customerSchema = z.object({
  name: z.string().min(2, 'Name must have at least 2 characters'),
  phone: z.string().min(10, 'Valid 10-digit phone number is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  city: z.string().optional(),
  notes: z.string().optional(),
});

export const leadSchema = z.object({
  customer_id: z.string().uuid().optional(),
  customer_name: z.string().min(2).optional(),
  customer_phone: z.string().min(10).optional(),
  customer_email: z.string().email().optional().or(z.literal('')),
  title: z.string().min(3, 'Trip title is required'),
  destination_preference: z.string().min(2, 'Destination is required'),
  travel_start_date: z.string().optional(),
  travel_end_date: z.string().optional(),
  duration_days: z.number().int().min(1).default(3),
  adults_count: z.number().int().min(1).default(2),
  children_count: z.number().int().min(0).default(0),
  budget: z.union([z.string(), z.number()]).default(0),
  source: z.string().default('Direct'),
  stage: z.enum(['new', 'contacted', 'qualified', 'quoted', 'won', 'lost']).default('new'),
  notes: z.string().optional(),
});

// AI Travel Planner Schemas (Module 3)
export const aiItineraryInputSchema = z.object({
  startingLocation: z.string().min(2, 'Starting location is required').default('Chandigarh'),
  destination: z.string().min(2, 'Destination is required'),
  durationDays: z.number().int().min(1).max(20).default(4),
  travelDates: z.string().optional(),
  adultsCount: z.number().int().min(1).default(2),
  childrenCount: z.number().int().min(0).default(0),
  budget: z.string().optional(),
  transportPreference: z.enum(['Private Sedan', 'Private SUV (Innova/Crysta)', 'Tempo Traveller', 'Self-Drive', 'Bus/Volvo']).default('Private Sedan'),
  accommodationPreference: z.enum(['Standard Homestay', '3-Star Deluxe', '4-Star Luxury', 'Boutique Heritage Resort']).default('3-Star Deluxe'),
  travelInterests: z.array(z.string()).default(['Scenic Views', 'Sightseeing']),
  specialRequirements: z.string().optional(),
});

export const itineraryDaySchema = z.object({
  day_number: z.number().int(),
  title: z.string(),
  description: z.string(),
  activities: z.array(z.string()),
  accommodation_notes: z.string().optional(),
  transport_notes: z.string().optional(),
  estimated_travel_time_hours: z.number().optional(),
});

export const structuredItineraryOutputSchema = z.object({
  title: z.string(),
  destination: z.string(),
  duration_days: z.number().int(),
  overview: z.string(),
  best_season: z.string(),
  recommended_vehicle: z.string(),
  estimated_cost_range: z.object({
    min: z.number(),
    max: z.number(),
    currency: z.literal('INR'),
  }),
  days: z.array(itineraryDaySchema),
  important_travel_tips: z.array(z.string()),
});

// Costing & Quotation Schemas (Module 5 & 6)
export const quotationItemSchema = z.object({
  category: z.string().min(1),
  description: z.string().min(1),
  unit_cost: z.union([z.string(), z.number()]),
  quantity: z.number().int().min(1).default(1),
  total_cost: z.union([z.string(), z.number()]),
});

export const quotationCreateSchema = z.object({
  customer_id: z.string().uuid(),
  lead_id: z.string().uuid().optional(),
  itinerary_id: z.string().uuid().optional(),
  items: z.array(quotationItemSchema).min(1, 'At least one cost item is required'),
  markup_type: z.enum(['percentage', 'fixed']).default('percentage'),
  markup_value: z.union([z.string(), z.number()]).default(15),
  discount_amount: z.union([z.string(), z.number()]).default(0),
  tax_percentage: z.union([z.string(), z.number()]).default(5),
  valid_until: z.string().optional(),
  inclusions: z.array(z.string()).default([]),
  exclusions: z.array(z.string()).default([]),
  terms_and_conditions: z.string().optional(),
});

// Booking Schema (Module 7)
export const bookingCreateSchema = z.object({
  customer_id: z.string().uuid(),
  quotation_id: z.string().uuid().optional(),
  start_date: z.string(),
  end_date: z.string(),
  total_amount: z.union([z.string(), z.number()]),
  advance_amount: z.union([z.string(), z.number()]).default(0),
  payment_method: z.enum(['upi', 'bank_transfer', 'credit_card', 'cash', 'cheque', 'other']).default('upi'),
  reference_number: z.string().optional(),
  travellers_count: z.number().int().min(1).default(2),
  notes: z.string().optional(),
});

// Payment Recording Schema (Module 8)
export const paymentRecordSchema = z.object({
  booking_id: z.string().uuid(),
  amount: z.union([z.string(), z.number()]),
  payment_date: z.string(),
  payment_method: z.enum(['upi', 'bank_transfer', 'credit_card', 'cash', 'cheque', 'other']),
  reference_number: z.string().optional(),
  notes: z.string().optional(),
});

// Supplier Schema (Module 9)
export const supplierSchema = z.object({
  name: z.string().min(2, 'Supplier name required'),
  category: z.enum(['hotel', 'homestay', 'taxi_operator', 'activity_provider', 'local_guide', 'restaurant', 'other']),
  contact_person: z.string().optional(),
  phone: z.string().min(10, 'Valid phone required'),
  email: z.string().email().optional().or(z.literal('')),
  city: z.string().min(2, 'City required'),
  state: z.string().default('Himachal Pradesh'),
  address: z.string().optional(),
  notes: z.string().optional(),
});

// Traveller Enquiry & Lead Generation Schemas (Phase 1, Task 2)
export const travellerEnquiryInputSchema = z.object({
  name: z.string().min(2, 'Name must have at least 2 characters').max(100),
  phone: z.string().min(10, 'A valid 10-digit mobile number is required').max(20),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  destination: z.string().min(2, 'Destination circuit is required'),
  startingLocation: z.string().min(2, 'Starting location is required').default('Chandigarh'),
  travelStartDate: z.string().optional().or(z.literal('')),
  travelEndDate: z.string().optional().or(z.literal('')),
  durationDays: z.coerce.number().int().min(1, 'Trip duration must be at least 1 day').max(30).default(4),
  adults: z.coerce.number().int().min(1, 'At least 1 adult traveller is required').max(50).default(2),
  children: z.coerce.number().int().min(0).max(30).default(0),
  budget: z.coerce.number().min(5000, 'Minimum realistic trip budget is ₹5,000').default(50000),
  transportPreference: z.string().default('Private Sedan'),
  accommodationPreference: z.string().default('3-Star Deluxe'),
  travelPreferences: z.array(z.string()).default([]),
  notes: z.string().max(1000).optional().or(z.literal('')),
  consentGiven: z.boolean().refine((val) => val === true, {
    message: 'You must consent to sharing your enquiry with verified travel agencies.',
  }),
  consentScope: z.string().default('dispatch_to_3_verified_agencies'),
});

export type TravellerEnquiryInput = z.infer<typeof travellerEnquiryInputSchema>;

export const agencyLeadActionSchema = z.object({
  action: z.enum(['mark_viewed', 'accept', 'reject']),
  reason: z.string().optional(),
});

export type AgencyLeadAction = z.infer<typeof agencyLeadActionSchema>;

