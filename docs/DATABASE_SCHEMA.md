# Travetic Database Schema Specification

## 1. Principles
- **PostgreSQL 15+** with `uuid-ossp` and `vector` extensions.
- **Strict Tenancy**: Every tenant entity has `organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE`.
- **Financial Precision**: All monetary values use `NUMERIC(12, 2)`.
- **Timestamps**: `created_at TIMESTAMPTZ DEFAULT timezone('utc', now())` and `updated_at`.
- **RLS Enforced**: `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` on all tables.

---

## 2. Enums

```sql
CREATE TYPE membership_role AS ENUM ('owner', 'admin', 'sales', 'operations', 'accountant');
CREATE TYPE membership_status AS ENUM ('active', 'invited', 'suspended');
CREATE TYPE lead_stage AS ENUM ('new', 'contacted', 'qualified', 'quoted', 'won', 'lost');
CREATE TYPE quotation_status AS ENUM ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'expired');
CREATE TYPE booking_status AS ENUM ('draft', 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
CREATE TYPE payment_status AS ENUM ('pending', 'partial', 'paid', 'refunded', 'failed');
CREATE TYPE payment_method AS ENUM ('bank_transfer', 'upi', 'credit_card', 'cash', 'cheque', 'other');
CREATE TYPE supplier_category AS ENUM ('hotel', 'homestay', 'taxi_operator', 'activity_provider', 'local_guide', 'restaurant', 'other');
```

---

## 3. Core Tables Summary

### Tenancy & Identity
- `organizations`: id, name, slug, logo_url, phone, email, address, gst_number, created_at, updated_at
- `profiles`: id (matches auth.users), full_name, phone, avatar_url, preferred_language, created_at, updated_at
- `memberships`: id, organization_id, user_id, role, status, created_at
- `invitations`: id, organization_id, email, role, token, expires_at, created_at
- `subscription_plans`: id, name, code, monthly_price, ai_token_limit, max_users, max_active_leads
- `subscriptions`: id, organization_id, plan_id, status, current_period_start, current_period_end

### CRM & Leads
- `customers`: id, organization_id, name, email, phone, city, notes, created_at
- `leads`: id, organization_id, customer_id, title, source, stage, budget, travel_start_date, travel_end_date, adults_count, children_count, assigned_to_user_id, created_at
- `lead_activities`: id, organization_id, lead_id, actor_user_id, activity_type, notes, created_at
- `follow_up_tasks`: id, organization_id, lead_id, assigned_to_user_id, title, due_at, is_completed, created_at

### Travel Knowledge & Packages
- `destinations`: id, name, state, region, description, hero_image_url, ideal_days, best_season, coordinates
- `packages`: id, organization_id, name, destination_id, duration_days, duration_nights, base_price, overview, highlights, is_public, created_at
- `package_items`: id, organization_id, package_id, item_type, title, cost_estimate, day_number
- `itineraries`: id, organization_id, lead_id, customer_id, title, starting_point, destination, duration_days, adult_count, child_count, total_estimated_cost, status, created_at
- `itinerary_days`: id, organization_id, itinerary_id, day_number, title, description, accommodation_notes, transport_notes, activities
- `itinerary_versions`: id, organization_id, itinerary_id, version_number, snapshot, created_by_user_id, created_at

### Suppliers & Costing
- `suppliers`: id, organization_id, name, category, contact_person, phone, email, city, state, address, is_verified, notes
- `supplier_services`: id, organization_id, supplier_id, service_name, unit, default_rate, description
- `supplier_rates`: id, organization_id, supplier_id, service_id, season_type, rate, valid_from, valid_to

### Quotations & Proposals
- `quotations`: id, organization_id, lead_id, customer_id, itinerary_id, quotation_number, total_cost, markup_amount, tax_percentage, tax_amount, grand_total, status, valid_until, terms_and_conditions, created_at
- `quotation_items`: id, organization_id, quotation_id, category, description, unit_cost, quantity, total_cost
- `quotation_versions`: id, organization_id, quotation_id, version_number, snapshot, created_at

### Bookings & Operations
- `bookings`: id, organization_id, quotation_id, customer_id, booking_reference, status, start_date, end_date, total_amount, paid_amount, balance_amount, created_at
- `booking_travellers`: id, organization_id, booking_id, full_name, age, gender, id_type, id_number
- `booking_suppliers`: id, organization_id, booking_id, supplier_id, service_description, agreed_cost, payment_status

### Finance & Transactions
- `payments`: id, organization_id, booking_id, amount, payment_date, payment_method, reference_number, notes, status, created_at
- `invoices`: id, organization_id, booking_id, invoice_number, invoice_date, due_date, subtotal, tax_total, grand_total, pdf_url
- `expenses`: id, organization_id, booking_id, category, supplier_id, amount, receipt_url, payment_date
- `refunds`: id, organization_id, payment_id, amount, reason, processed_at

### AI & Vector Storage
- `knowledge_documents`: id, title, category, destination_id, content, metadata, verification_status
- `knowledge_chunks`: id, document_id, chunk_index, content, embedding (vector(1536))
- `ai_generations`: id, organization_id, user_id, prompt_type, prompt_tokens, completion_tokens, raw_output, metadata, created_at
- `audit_logs`: id, organization_id, actor_user_id, action, entity_type, entity_id, diff, ip_address, created_at
