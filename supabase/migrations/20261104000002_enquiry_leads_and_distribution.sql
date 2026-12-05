-- ==============================================================================
-- Travetic Migration: Traveller Enquiry Submission, Lead Qualification & Distribution
-- Version: 1.2 (2026-11-04)
-- ==============================================================================

-- 1. Extend Organizations table for deterministic matching criteria
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'is_verified') THEN
        ALTER TABLE public.organizations ADD COLUMN is_verified BOOLEAN NOT NULL DEFAULT false;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'destinations_covered') THEN
        ALTER TABLE public.organizations ADD COLUMN destinations_covered TEXT[] DEFAULT ARRAY['Manali & Solang Valley', 'Shimla & Kufri']::TEXT[];
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'service_categories') THEN
        ALTER TABLE public.organizations ADD COLUMN service_categories TEXT[] DEFAULT ARRAY['Honeymoon', 'Family', 'Adventure']::TEXT[];
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'rating') THEN
        ALTER TABLE public.organizations ADD COLUMN rating NUMERIC(3, 2) DEFAULT 4.80;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'reviews_count') THEN
        ALTER TABLE public.organizations ADD COLUMN reviews_count INTEGER DEFAULT 0;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'min_budget') THEN
        ALTER TABLE public.organizations ADD COLUMN min_budget NUMERIC(12, 2) DEFAULT 10000.00;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'max_budget') THEN
        ALTER TABLE public.organizations ADD COLUMN max_budget NUMERIC(12, 2) DEFAULT 500000.00;
    END IF;
END $$;

-- 2. Extend Marketplace Enquiries table
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'reference_number') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN reference_number VARCHAR(50) UNIQUE;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'starting_location') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN starting_location VARCHAR(150) DEFAULT 'Chandigarh';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'travel_start_date') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN travel_start_date DATE;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'travel_end_date') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN travel_end_date DATE;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'travel_preferences') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN travel_preferences JSONB DEFAULT '[]'::jsonb;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'consent_given') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN consent_given BOOLEAN NOT NULL DEFAULT false;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'consent_timestamp') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN consent_timestamp TIMESTAMPTZ;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'consent_scope') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN consent_scope TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'qualification_score') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN qualification_score INTEGER DEFAULT 0;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'qualification_tier') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN qualification_tier VARCHAR(50) DEFAULT 'unqualified';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'qualification_reasons') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN qualification_reasons JSONB DEFAULT '[]'::jsonb;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'marketplace_enquiries' AND column_name = 'ip_hash') THEN
        ALTER TABLE public.marketplace_enquiries ADD COLUMN ip_hash VARCHAR(64);
    END IF;
END $$;

-- 3. Extend Enquiry Agency Matches table
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'enquiry_agency_matches' AND column_name = 'viewed_at') THEN
        ALTER TABLE public.enquiry_agency_matches ADD COLUMN viewed_at TIMESTAMPTZ;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'enquiry_agency_matches' AND column_name = 'responded_at') THEN
        ALTER TABLE public.enquiry_agency_matches ADD COLUMN responded_at TIMESTAMPTZ;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'enquiry_agency_matches' AND column_name = 'rejection_reason') THEN
        ALTER TABLE public.enquiry_agency_matches ADD COLUMN rejection_reason TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'enquiry_agency_matches' AND column_name = 'assigned_lead_id') THEN
        ALTER TABLE public.enquiry_agency_matches ADD COLUMN assigned_lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL;
    END IF;
END $$;

-- 4. RLS Policies for Marketplace Enquiries Access Control
-- Allow agencies to view enquiries matched to their organization
DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'marketplace_enquiries' AND policyname = 'agencies_view_assigned_enquiries'
    ) THEN
        CREATE POLICY "agencies_view_assigned_enquiries" ON public.marketplace_enquiries
            FOR SELECT USING (
                EXISTS (
                    SELECT 1 FROM public.enquiry_agency_matches m
                    WHERE m.enquiry_id = marketplace_enquiries.id
                      AND public.has_org_access(m.organization_id)
                )
            );
    END IF;
END $$;

-- Allow agencies to update match status (viewed, accepted, rejected)
DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'enquiry_agency_matches' AND policyname = 'agencies_update_assigned_matches'
    ) THEN
        CREATE POLICY "agencies_update_assigned_matches" ON public.enquiry_agency_matches
            FOR UPDATE USING (public.has_org_access(organization_id))
            WITH CHECK (public.has_org_access(organization_id));
    END IF;
END $$;

-- 5. Indexes for fast lookups & matching
CREATE INDEX IF NOT EXISTS idx_enquiries_ref ON public.marketplace_enquiries(reference_number);
CREATE INDEX IF NOT EXISTS idx_enquiries_dest ON public.marketplace_enquiries(destination, status);
CREATE INDEX IF NOT EXISTS idx_enquiry_matches_org ON public.enquiry_agency_matches(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_enquiry_matches_enquiry ON public.enquiry_agency_matches(enquiry_id);
CREATE INDEX IF NOT EXISTS idx_orgs_matching ON public.organizations(is_verified, status);
