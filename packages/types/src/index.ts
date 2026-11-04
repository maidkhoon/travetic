export type MembershipRole = 'owner' | 'admin' | 'sales' | 'operations' | 'accountant';
export type MembershipStatus = 'active' | 'invited' | 'suspended';
export type LeadStage = 'new' | 'contacted' | 'qualified' | 'quoted' | 'won' | 'lost';
export type QuotationStatus = 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired';
export type BookingStatus = 'draft' | 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded' | 'failed';
export type PaymentMethod = 'bank_transfer' | 'upi' | 'credit_card' | 'cash' | 'cheque' | 'other';
export type SupplierCategory = 'hotel' | 'homestay' | 'taxi_operator' | 'activity_provider' | 'local_guide' | 'restaurant' | 'other';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo_url?: string | null;
  email?: string | null;
  phone?: string | null;
  gst_number?: string | null;
  pan_number?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string;
  country?: string;
  currency?: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  full_name: string;
  phone?: string | null;
  avatar_url?: string | null;
  preferred_language?: string;
  created_at: string;
  updated_at: string;
}

export interface Membership {
  id: string;
  organization_id: string;
  user_id: string;
  role: MembershipRole;
  status: MembershipStatus;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  organization_id: string;
  name: string;
  email?: string | null;
  phone: string;
  city?: string | null;
  country?: string;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id: string;
  organization_id: string;
  customer_id: string;
  title: string;
  destination_preference?: string | null;
  travel_start_date?: string | null;
  travel_end_date?: string | null;
  duration_days: number;
  adults_count: number;
  children_count: number;
  budget: string | number;
  source: string;
  stage: LeadStage;
  assigned_to_user_id?: string | null;
  notes?: string | null;
  customer?: Customer;
  created_at: string;
  updated_at: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  region?: string | null;
  description?: string | null;
  hero_image_url?: string | null;
  ideal_days: number;
  best_season?: string | null;
  altitude_meters?: number | null;
  popular_attractions: string[];
}

export interface ItineraryDay {
  id?: string;
  day_number: number;
  title: string;
  description: string;
  activities: string[];
  accommodation_notes?: string;
  transport_notes?: string;
  estimated_travel_time_hours?: number;
}

export interface Itinerary {
  id: string;
  organization_id: string;
  lead_id?: string | null;
  customer_id?: string | null;
  title: string;
  starting_point: string;
  destination: string;
  duration_days: number;
  adult_count: number;
  child_count: number;
  transport_type: string;
  accommodation_category: string;
  total_estimated_cost: string | number;
  status: string;
  is_ai_generated: boolean;
  days: ItineraryDay[];
  created_at: string;
  updated_at: string;
}

export interface Supplier {
  id: string;
  organization_id: string;
  name: string;
  category: SupplierCategory;
  contact_person?: string | null;
  phone: string;
  email?: string | null;
  city: string;
  state: string;
  address?: string | null;
  is_verified: boolean;
  notes?: string | null;
  created_at: string;
}

export interface QuotationItem {
  id?: string;
  category: string;
  description: string;
  unit_cost: string | number;
  quantity: number;
  total_cost: string | number;
}

export interface Quotation {
  id: string;
  organization_id: string;
  lead_id?: string | null;
  customer_id: string;
  itinerary_id?: string | null;
  quotation_number: string;
  total_cost: string | number;
  markup_amount: string | number;
  markup_percentage: string | number;
  tax_percentage: string | number;
  tax_amount: string | number;
  grand_total: string | number;
  currency: string;
  status: QuotationStatus;
  share_token?: string | null;
  valid_until?: string | null;
  inclusions: string[];
  exclusions: string[];
  terms_and_conditions?: string | null;
  items?: QuotationItem[];
  created_at: string;
}

export interface Booking {
  id: string;
  organization_id: string;
  quotation_id?: string | null;
  customer_id: string;
  booking_reference: string;
  status: BookingStatus;
  start_date: string;
  end_date: string;
  total_amount: string | number;
  paid_amount: string | number;
  balance_amount: string | number;
  assigned_manager_id?: string | null;
  notes?: string | null;
  created_at: string;
}

export interface Payment {
  id: string;
  organization_id: string;
  booking_id: string;
  amount: string | number;
  payment_date: string;
  payment_method: PaymentMethod;
  reference_number?: string | null;
  notes?: string | null;
  status: PaymentStatus;
  created_at: string;
}

export interface MarketplaceEnquiry {
  id: string;
  traveller_name: string;
  traveller_phone: string;
  traveller_email?: string | null;
  destination: string;
  starting_point: string;
  start_date?: string | null;
  duration_days: number;
  adults_count: number;
  children_count: number;
  budget: string | number;
  transport_preference: string;
  accommodation_tier: string;
  special_notes?: string | null;
  share_token: string;
  status: 'open' | 'matched' | 'quotes_received' | 'booked' | 'expired';
  created_at: string;
}

export interface MarketplaceBid {
  id: string;
  enquiry_id: string;
  organization_id: string;
  agency_name: string;
  agency_logo?: string;
  headline: string;
  total_price: string | number;
  inclusions_summary: string;
  exclusions_summary?: string;
  hotel_names: string;
  vehicle_model: string;
  status: 'submitted' | 'viewed' | 'accepted' | 'rejected';
  created_at: string;
}

export interface TravellerReview {
  id: string;
  organization_id: string;
  traveller_name: string;
  rating: number;
  review_text: string;
  destination: string;
  is_verified: boolean;
  created_at: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    total?: number;
  };
}
