-- ==============================================================================
-- Travetic Migration: Auth Identity, Membership Policies & Lifecycle Hooks
-- Version: 1.1 (2026-11-04)
-- ==============================================================================

-- 1. Auto-create User Profile on Supabase Auth Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, phone)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data->>'phone'
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
        updated_at = timezone('utc', now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users table
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Profiles INSERT Policy (Allow authenticated users to insert own profile directly if needed)
DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'profiles' AND policyname = 'users_insert_own_profile'
    ) THEN
        CREATE POLICY "users_insert_own_profile" ON public.profiles 
            FOR INSERT WITH CHECK (id = auth.uid());
    END IF;
END $$;

-- 3. Memberships RLS Policies (Fixing missing RLS policies from initial migration)
DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'memberships' AND policyname = 'users_read_own_memberships'
    ) THEN
        CREATE POLICY "users_read_own_memberships" ON public.memberships 
            FOR SELECT USING (user_id = auth.uid());
    END IF;
END $$;

DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'memberships' AND policyname = 'org_members_view_colleagues'
    ) THEN
        CREATE POLICY "org_members_view_colleagues" ON public.memberships 
            FOR SELECT USING (public.has_org_access(organization_id));
    END IF;
END $$;

DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'memberships' AND policyname = 'org_owners_manage_members'
    ) THEN
        CREATE POLICY "org_owners_manage_members" ON public.memberships 
            FOR ALL USING (
                EXISTS (
                    SELECT 1 FROM public.memberships m
                    WHERE m.organization_id = memberships.organization_id
                      AND m.user_id = auth.uid()
                      AND m.role IN ('owner', 'admin')
                      AND m.status = 'active'
                )
            );
    END IF;
END $$;

-- 4. Organizations Update Policy
DO $$ BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'organizations' AND policyname = 'owners_update_organization'
    ) THEN
        CREATE POLICY "owners_update_organization" ON public.organizations 
            FOR UPDATE USING (
                EXISTS (
                    SELECT 1 FROM public.memberships m
                    WHERE m.organization_id = organizations.id
                      AND m.user_id = auth.uid()
                      AND m.role IN ('owner', 'admin')
                      AND m.status = 'active'
                )
            );
    END IF;
END $$;

-- 5. Helper Function: Get Current User Primary Organization
CREATE OR REPLACE FUNCTION public.get_current_user_org_id()
RETURNS UUID AS $$
DECLARE
    org_id UUID;
BEGIN
    SELECT organization_id INTO org_id
    FROM public.memberships
    WHERE user_id = auth.uid()
      AND status = 'active'
    ORDER BY created_at ASC
    LIMIT 1;

    RETURN org_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
