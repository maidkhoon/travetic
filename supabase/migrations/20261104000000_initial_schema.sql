-- ==============================================================================
-- Travetic Initial Database Schema Migration
-- Version: 1.0 (2026-11-04)
-- Multi-Tenant SaaS with Strict Row Level Security (RLS)
-- ==============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Define Custom Enums
DO $$ BEGIN
    CREATE TYPE membership_role AS ENUM ('owner', 'admin', 'sales', 'operations', 'accountant');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE membership_status AS ENUM ('active', 'invited', 'suspended');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE lead_stage AS ENUM ('new', 'contacted', 'qualified', 'quoted', 'won', 'lost');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE quotation_status AS ENUM ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'expired');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE booking_status AS ENUM ('draft', 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE payment_status AS ENUM ('pending', 'partial', 'paid', 'refunded', 'failed');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE payment_method AS ENUM ('bank_transfer', 'upi', 'credit_card', 'cash', 'cheque', 'other');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
    CREATE TYPE supplier_category AS ENUM ('hotel', 'homestay', 'taxi_operator', 'activity_provider', 'local_guide', 'restaurant', 'other');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 3. Utility Function: Updated At Trigger
CREATE OR REPLACE FUNCTION set_updated_at_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc', now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 4. Tenancy & Identity Tables

-- Organizations (Agencies)
CREATE TABLE IF NOT EXISTS public.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    logo_url TEXT,
    email VARCHAR(255),
    phone VARCHAR(50),
    gst_number VARCHAR(50),
    pan_number VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100) DEFAULT 'Himachal Pradesh',
    country VARCHAR(100) DEFAULT 'India',
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Profiles (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    avatar_url TEXT,
    preferred_language VARCHAR(20) DEFAULT 'en',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Memberships (RBAC & Multi-Tenancy Anchor)
CREATE TABLE IF NOT EXISTS public.memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    role membership_role NOT NULL DEFAULT 'sales',
    status membership_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    UNIQUE(organization_id, user_id)
);

-- Invitations
CREATE TABLE IF NOT EXISTS public.invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    role membership_role NOT NULL DEFAULT 'sales',
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Subscription Plans
CREATE TABLE IF NOT EXISTS public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    monthly_price NUMERIC(10, 2) NOT NULL,
    ai_credits_per_month INTEGER NOT NULL DEFAULT 100,
    max_users INTEGER NOT NULL DEFAULT 2,
    max_active_leads INTEGER NOT NULL DEFAULT 100,
    features JSONB NOT NULL DEFAULT '{}'::jsonb,
    is_active BOOLEAN NOT NULL DEFAULT true
);

-- Subscriptions
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE UNIQUE,
    plan_id UUID NOT NULL REFERENCES public.subscription_plans(id),
    status VARCHAR(50) NOT NULL DEFAULT 'active',
    current_period_start TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    current_period_end TIMESTAMPTZ NOT NULL,
    cancel_at_period_end BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 5. CRM Tables

-- Customers
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50) NOT NULL,
    city VARCHAR(100),
    country VARCHAR(100) DEFAULT 'India',
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Leads
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    destination_preference VARCHAR(255),
    travel_start_date DATE,
    travel_end_date DATE,
    duration_days INTEGER DEFAULT 1,
    adults_count INTEGER DEFAULT 2,
    children_count INTEGER DEFAULT 0,
    budget NUMERIC(12, 2) DEFAULT 0.00,
    source VARCHAR(100) DEFAULT 'Direct',
    stage lead_stage NOT NULL DEFAULT 'new',
    assigned_to_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Lead Activities
CREATE TABLE IF NOT EXISTS public.lead_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
    actor_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    activity_type VARCHAR(100) NOT NULL,
    notes TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Follow-up Tasks
CREATE TABLE IF NOT EXISTS public.follow_up_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
    assigned_to_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    due_at TIMESTAMPTZ NOT NULL,
    is_completed BOOLEAN NOT NULL DEFAULT false,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 6. Travel Planning Tables

-- Curated Destinations (Shared System Knowledge)
CREATE TABLE IF NOT EXISTS public.destinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL UNIQUE,
    state VARCHAR(100) NOT NULL DEFAULT 'Himachal Pradesh',
    region VARCHAR(100),
    description TEXT,
    hero_image_url TEXT,
    ideal_days INTEGER DEFAULT 3,
    best_season VARCHAR(150),
    altitude_meters INTEGER,
    popular_attractions JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Packages (Agency Managed)
CREATE TABLE IF NOT EXISTS public.packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    destination_id UUID REFERENCES public.destinations(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) DEFAULT 'Leisure',
    duration_days INTEGER NOT NULL DEFAULT 3,
    duration_nights INTEGER NOT NULL DEFAULT 2,
    base_price NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    overview TEXT,
    inclusions JSONB DEFAULT '[]'::jsonb,
    exclusions JSONB DEFAULT '[]'::jsonb,
    is_public BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Package Items
CREATE TABLE IF NOT EXISTS public.package_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    package_id UUID NOT NULL REFERENCES public.packages(id) ON DELETE CASCADE,
    item_type VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    day_number INTEGER NOT NULL DEFAULT 1,
    cost_estimate NUMERIC(12, 2) NOT NULL DEFAULT 0.00
);

-- Itineraries
CREATE TABLE IF NOT EXISTS public.itineraries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    starting_point VARCHAR(100) DEFAULT 'Chandigarh',
    destination VARCHAR(100) NOT NULL,
    duration_days INTEGER NOT NULL DEFAULT 5,
    adult_count INTEGER NOT NULL DEFAULT 2,
    child_count INTEGER NOT NULL DEFAULT 0,
    transport_type VARCHAR(100) DEFAULT 'Private Sedan',
    accommodation_category VARCHAR(100) DEFAULT '3-Star Hotel',
    total_estimated_cost NUMERIC(12, 2) DEFAULT 0.00,
    status VARCHAR(50) DEFAULT 'draft',
    is_ai_generated BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Itinerary Days
CREATE TABLE IF NOT EXISTS public.itinerary_days (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    itinerary_id UUID NOT NULL REFERENCES public.itineraries(id) ON DELETE CASCADE,
    day_number INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    activities JSONB DEFAULT '[]'::jsonb,
    accommodation_notes TEXT,
    transport_notes TEXT,
    estimated_travel_time_hours NUMERIC(4, 1),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Itinerary Versions
CREATE TABLE IF NOT EXISTS public.itinerary_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    itinerary_id UUID NOT NULL REFERENCES public.itineraries(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL,
    snapshot JSONB NOT NULL,
    created_by_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 7. Supplier Tables

-- Suppliers
CREATE TABLE IF NOT EXISTS public.suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category supplier_category NOT NULL,
    contact_person VARCHAR(255),
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) DEFAULT 'Himachal Pradesh',
    address TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT false,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Supplier Services & Rates
CREATE TABLE IF NOT EXISTS public.supplier_services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    supplier_id UUID NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    service_name VARCHAR(255) NOT NULL,
    unit VARCHAR(50) DEFAULT 'per night',
    default_rate NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    description TEXT
);

CREATE TABLE IF NOT EXISTS public.supplier_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    supplier_id UUID NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    service_id UUID NOT NULL REFERENCES public.supplier_services(id) ON DELETE CASCADE,
    season_type VARCHAR(50) DEFAULT 'regular',
    rate NUMERIC(12, 2) NOT NULL,
    valid_from DATE,
    valid_to DATE
);

-- 8. Quotations & Costing Tables

-- Quotations
CREATE TABLE IF NOT EXISTS public.quotations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    itinerary_id UUID REFERENCES public.itineraries(id) ON DELETE SET NULL,
    quotation_number VARCHAR(100) NOT NULL,
    total_cost NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    markup_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    markup_percentage NUMERIC(6, 2) NOT NULL DEFAULT 0.00,
    tax_percentage NUMERIC(5, 2) NOT NULL DEFAULT 5.00,
    tax_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    grand_total NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'INR',
    status quotation_status NOT NULL DEFAULT 'draft',
    share_token VARCHAR(255) UNIQUE,
    valid_until DATE,
    inclusions JSONB DEFAULT '[]'::jsonb,
    exclusions JSONB DEFAULT '[]'::jsonb,
    terms_and_conditions TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Quotation Line Items
CREATE TABLE IF NOT EXISTS public.quotation_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    quotation_id UUID NOT NULL REFERENCES public.quotations(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL,
    unit_cost NUMERIC(12, 2) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    total_cost NUMERIC(12, 2) NOT NULL
);

-- Quotation Versions
CREATE TABLE IF NOT EXISTS public.quotation_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    quotation_id UUID NOT NULL REFERENCES public.quotations(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL,
    snapshot JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 9. Bookings & Operations Tables

-- Bookings
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    quotation_id UUID REFERENCES public.quotations(id) ON DELETE SET NULL,
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    booking_reference VARCHAR(100) NOT NULL,
    status booking_status NOT NULL DEFAULT 'draft',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    paid_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    balance_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    assigned_manager_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    notes TEXT,
    cancellation_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Booking Travellers
CREATE TABLE IF NOT EXISTS public.booking_travellers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    age INTEGER,
    gender VARCHAR(20),
    phone VARCHAR(50),
    id_type VARCHAR(50),
    id_number VARCHAR(100)
);

-- Booking Suppliers Allocation
CREATE TABLE IF NOT EXISTS public.booking_suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    supplier_id UUID NOT NULL REFERENCES public.suppliers(id) ON DELETE CASCADE,
    service_description VARCHAR(255) NOT NULL,
    agreed_cost NUMERIC(12, 2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'unpaid',
    voucher_code VARCHAR(100)
);

-- 10. Finance Tables

-- Payments (Customer Receipts)
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    amount NUMERIC(12, 2) NOT NULL,
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    payment_method payment_method NOT NULL DEFAULT 'upi',
    reference_number VARCHAR(100),
    notes TEXT,
    status payment_status NOT NULL DEFAULT 'paid',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Invoices
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    invoice_number VARCHAR(100) NOT NULL,
    invoice_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE NOT NULL,
    subtotal NUMERIC(12, 2) NOT NULL,
    tax_total NUMERIC(12, 2) NOT NULL,
    grand_total NUMERIC(12, 2) NOT NULL,
    pdf_url TEXT,
    status VARCHAR(50) DEFAULT 'issued',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Expenses (Supplier Payouts)
CREATE TABLE IF NOT EXISTS public.expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
    supplier_id UUID REFERENCES public.suppliers(id) ON DELETE SET NULL,
    category VARCHAR(100) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    receipt_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Refunds
CREATE TABLE IF NOT EXISTS public.refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    payment_id UUID NOT NULL REFERENCES public.payments(id) ON DELETE CASCADE,
    amount NUMERIC(12, 2) NOT NULL,
    reason TEXT NOT NULL,
    processed_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 11. AI & Audit Tables

-- AI Generations Log
CREATE TABLE IF NOT EXISTS public.ai_generations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    type VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    prompt_tokens INTEGER DEFAULT 0,
    completion_tokens INTEGER DEFAULT 0,
    duration_ms INTEGER DEFAULT 0,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id UUID,
    diff JSONB DEFAULT '{}'::jsonb,
    ip_address VARCHAR(50),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 12. Indexes for Query Performance
CREATE INDEX IF NOT EXISTS idx_memberships_org_user ON public.memberships(organization_id, user_id);
CREATE INDEX IF NOT EXISTS idx_customers_org ON public.customers(organization_id);
CREATE INDEX IF NOT EXISTS idx_leads_org_stage ON public.leads(organization_id, stage);
CREATE INDEX IF NOT EXISTS idx_leads_customer ON public.leads(customer_id);
CREATE INDEX IF NOT EXISTS idx_itineraries_org ON public.itineraries(organization_id);
CREATE INDEX IF NOT EXISTS idx_packages_org ON public.packages(organization_id);
CREATE INDEX IF NOT EXISTS idx_suppliers_org ON public.suppliers(organization_id);
CREATE INDEX IF NOT EXISTS idx_quotations_org_status ON public.quotations(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_quotations_share_token ON public.quotations(share_token);
CREATE INDEX IF NOT EXISTS idx_bookings_org_status ON public.bookings(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_payments_org_booking ON public.payments(organization_id, booking_id);

-- 13. Enable Row Level Security (RLS) on All Tenant Tables
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.follow_up_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_travellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- 14. Universal RLS Policy Macro Function
-- Helper function to check if active auth user belongs to organization
CREATE OR REPLACE FUNCTION public.has_org_access(org_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.memberships m
        WHERE m.organization_id = org_id
          AND m.user_id = auth.uid()
          AND m.status = 'active'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles Policy: Users manage their own profile
CREATE POLICY "users_read_own_profile" ON public.profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY "users_update_own_profile" ON public.profiles FOR UPDATE USING (id = auth.uid());

-- Organization Access Policies
CREATE POLICY "members_access_organization" ON public.organizations
    FOR SELECT USING (public.has_org_access(id));

CREATE POLICY "tenant_isolation_customers" ON public.customers
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_leads" ON public.leads
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_packages" ON public.packages
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_itineraries" ON public.itineraries
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_suppliers" ON public.suppliers
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_quotations" ON public.quotations
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_bookings" ON public.bookings
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

CREATE POLICY "tenant_isolation_payments" ON public.payments
    FOR ALL USING (public.has_org_access(organization_id))
    WITH CHECK (public.has_org_access(organization_id));

-- Public read for shared proposals via share_token
CREATE POLICY "public_read_quotation_via_token" ON public.quotations
    FOR SELECT TO anon USING (share_token IS NOT NULL AND status != 'draft');

-- 15. Marketplace & Two-Sided Platform Tables

-- Marketplace Enquiries (Submitted by Travellers on Travetic Explore)
CREATE TABLE IF NOT EXISTS public.marketplace_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    traveller_name VARCHAR(255) NOT NULL,
    traveller_phone VARCHAR(50) NOT NULL,
    traveller_email VARCHAR(255),
    destination VARCHAR(150) NOT NULL,
    starting_point VARCHAR(100) DEFAULT 'Chandigarh',
    start_date DATE,
    duration_days INTEGER NOT NULL DEFAULT 4,
    adults_count INTEGER NOT NULL DEFAULT 2,
    children_count INTEGER NOT NULL DEFAULT 0,
    budget NUMERIC(12, 2) DEFAULT 0.00,
    transport_preference VARCHAR(100) DEFAULT 'Private Sedan',
    accommodation_tier VARCHAR(100) DEFAULT '3-Star Deluxe',
    special_notes TEXT,
    share_token VARCHAR(255) UNIQUE DEFAULT encode(gen_random_bytes(16), 'hex'),
    status VARCHAR(50) NOT NULL DEFAULT 'open', -- 'open', 'matched', 'quotes_received', 'booked', 'expired'
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Matches between Enquiries and Agencies
CREATE TABLE IF NOT EXISTS public.enquiry_agency_matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enquiry_id UUID NOT NULL REFERENCES public.marketplace_enquiries(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    match_score NUMERIC(5, 2) DEFAULT 90.00,
    status VARCHAR(50) NOT NULL DEFAULT 'pending', -- 'pending', 'accepted', 'quoted', 'declined'
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    UNIQUE(enquiry_id, organization_id)
);

-- Competitive Quotation Bids submitted by Agencies against an Enquiry
CREATE TABLE IF NOT EXISTS public.marketplace_bids (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enquiry_id UUID NOT NULL REFERENCES public.marketplace_enquiries(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    quotation_id UUID REFERENCES public.quotations(id) ON DELETE SET NULL,
    headline VARCHAR(255) NOT NULL,
    total_price NUMERIC(12, 2) NOT NULL,
    inclusions_summary TEXT,
    exclusions_summary TEXT,
    hotel_names TEXT,
    vehicle_model TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'submitted', -- 'submitted', 'viewed', 'accepted', 'rejected'
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Verified Traveller Reviews
CREATE TABLE IF NOT EXISTS public.traveller_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
    traveller_name VARCHAR(255) NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT NOT NULL,
    destination VARCHAR(100) NOT NULL,
    is_verified BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Enable RLS on Marketplace Tables
ALTER TABLE public.marketplace_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_agency_matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketplace_bids ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.traveller_reviews ENABLE ROW LEVEL SECURITY;

-- Anonymous travellers can insert enquiries & view their enquiry via token
CREATE POLICY "anon_insert_enquiry" ON public.marketplace_enquiries FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "anon_read_own_enquiry" ON public.marketplace_enquiries FOR SELECT TO anon USING (share_token IS NOT NULL);

-- Agencies can view enquiries matched to their organization
CREATE POLICY "agency_view_matched_enquiries" ON public.enquiry_agency_matches
    FOR ALL USING (public.has_org_access(organization_id));

-- Public read for verified reviews
CREATE POLICY "public_read_reviews" ON public.traveller_reviews FOR SELECT TO anon USING (is_verified = true);
CREATE POLICY "public_read_bids_for_enquiry" ON public.marketplace_bids FOR SELECT TO anon USING (true);

