# Travetic — Phase 1: Comprehensive Project Audit Report

**Audit Date:** November 4, 2026  
**Auditor Role:** Senior Full-Stack Architect  
**Repository:** `travetic` (Monorepo with `apps/web`, `packages/schemas`, `packages/shared`, `packages/types`)  
**Product Scope:** AI-Powered Two-Sided Travel Marketplace & Agency Operating System (Himachal Pradesh Launch Phase)

---

## 1. Executive Summary

Travetic has established a strong architectural vision, extensive product documentation (PRD v2.0, Architecture specs, Security plans), a production-grade 35-table PostgreSQL multi-tenant schema with Row Level Security (RLS), and a responsive, mobile-optimized Next.js 15 frontend with dedicated B2C and B2B journeys.

However, from an engineering and functional perspective:
- **The frontend is almost entirely decoupled from the backend.** Except for the AI itinerary generation route (`/api/ai/itinerary/generate`), all customer marketplace pages (`/explore`, `/plan`, `/my-trip`, `/agencies`) and agency operations pages (`/dashboard`, `/crm`, `/costing`, `/customers`, `/bookings`, `/finance`, `/suppliers`, `/admin`) operate on hardcoded in-memory mock data.
- **Supabase is completely unintegrated in the application layer.** `@supabase/supabase-js` or `@supabase/ssr` is not installed in `apps/web/package.json`, no Supabase client instances exist in the application code, and Supabase URL/keys are absent from `apps/web/.env.local`.
- **Authentication is purely simulated.** The `/login` and `/register` pages use `setTimeout()` timers to navigate to `/dashboard` without creating user sessions, storing tokens, or checking credentials against `auth.users`.
- **The Core Business Objective (Lead Generation & Distribution) is non-operational.** When a traveller fills out the enquiry form on `/plan`, the form does not persist the enquiry to PostgreSQL, does not qualify the lead, does not match agencies, and does not dispatch enquiries to agency partners. The comparison portal (`/my-trip`) renders a static mock array of bids.
- **Security vulnerabilities exist.** All internal agency and administrative routes (`/dashboard`, `/crm`, `/finance`, `/admin`) lack authentication middleware and can be accessed anonymously. The live AI route (`/api/ai/itinerary/generate`) has no rate limiting or authentication guard, creating a vector for API key exhaustion.

---

## 2. Existing Architecture

### 2.1 Monorepo Topology

```
travetic/
├── apps/
│   └── web/                   # Next.js 15.1.7 (App Router, Tailwind CSS, Lucide Icons)
├── packages/
│   ├── schemas/               # Zod validation schemas (@travetic/schemas)
│   ├── shared/                # Decimal-safe calculation & utilities (@travetic/shared)
│   └── types/                 # TypeScript entity definitions (@travetic/types)
├── supabase/
│   ├── config.toml            # Local Supabase CLI configuration
│   ├── migrations/            # 20261104000000_initial_schema.sql (35 tables, RLS)
│   └── seed.sql               # Seed data for Himachal circuits & plans
└── docs/                      # Architectural specifications & PRDs
```

### 2.2 Technology Stack

| Layer | Existing Technology | Audit Finding |
| :--- | :--- | :--- |
| **Monorepo Manager** | `pnpm` workspaces (v11.1.3) | Operational. `pnpm approve-builds` required for `esbuild`. |
| **Frontend Framework** | Next.js 15.1.7, React 19, Tailwind CSS 3.4 | Operational. Responsive desktop & mobile views verified. |
| **Shared Libraries** | `decimal.js` (costing), `zod` (validation) | Operational. 3/3 Vitest tests pass in `packages/shared`. |
| **AI Integration** | NVIDIA AI NIM (`minimaxai/minimax-m3.1-flash`) | Operational via fetch in `/api/ai/itinerary/generate`. |
| **Database Engine** | PostgreSQL 15 via Supabase | Schema & seed files exist; zero runtime connection. |
| **Database Client** | None (`@supabase/supabase-js` missing) | **NOT INSTALLED.** |
| **Authentication** | None (client-side `setTimeout` redirect) | **MOCK DATA.** |
| **State Management** | React `useState` local state | Ephemeral in-memory state; lost on page refresh. |

---

## 3. Implemented Features

The following features have real, working algorithmic or computational logic:

| Feature | Implementation Path | Status | Evidence |
| :--- | :--- | :--- | :--- |
| **Decimal-Safe Costing Engine** | `packages/shared/src/decimal.ts` | **IMPLEMENTED** | Uses `decimal.js` with arbitrary precision for markups, discounts, and 5% GST. 3/3 automated Vitest tests pass (`packages/shared/src/decimal.test.ts`). |
| **Currency Formatter** | `packages/shared/src/currency.ts` | **IMPLEMENTED** | `formatINR()` correctly applies Indian numbering system (`₹1,50,000.00`). |
| **NVIDIA AI NIM Route** | `apps/web/src/app/api/ai/itinerary/generate/route.ts` | **IMPLEMENTED** | Validates with Zod, sends prompt with Himachal mountain transit rules to `https://integrate.api.nvidia.com/v1/chat/completions`, cleans markdown, and validates response schema. |
| **Deterministic AI Fallback** | `apps/web/src/app/api/ai/itinerary/generate/route.ts` (L140-184) | **IMPLEMENTED** | When AI times out or API key is absent, deterministic Himachal Knowledge Base generates structured day-wise plans. |
| **Costing Calculation API** | `apps/web/src/app/api/costing/calculate/route.ts` | **IMPLEMENTED** | Accepts line items, applies decimal costing logic, and returns formatted JSON. |
| **Mobile Navigation System** | `apps/web/src/components/layout/CustomerNavbar.tsx`, `CustomerBottomNav.tsx` | **IMPLEMENTED** | Drawer menu, 5-tab sticky bottom navigation bar with active route highlight, notch safe-area padding. |
| **Static Next.js Build** | `apps/web/next.config.mjs` | **IMPLEMENTED** | `pnpm --filter web build` compiles 29/29 routes without errors (`experimental.cpus = 1` for Windows stability). |

---

## 4. Mock / Demo Functionality

The following modules display realistic UI and interactive controls but are backed entirely by static arrays or simulated delays:

| Module / Page | File Path | Status | Evidence |
| :--- | :--- | :--- | :--- |
| **Marketplace Package Browsing** | `apps/web/src/app/explore/page.tsx` | **MOCK DATA** | Packages are rendered from static array `marketPackages` (L20-99). Filter and search operate in-memory. |
| **Verified Agencies Directory** | `apps/web/src/app/agencies/page.tsx` | **MOCK DATA** | Agencies are rendered from static array `verifiedAgencies` (L18-63). No query to `organizations` table. |
| **Traveller Trip Planner Submission** | `apps/web/src/app/plan/page.tsx` | **MOCK DATA** | Form submit triggers `setTimeout(() => setSubmitted(true), 1200)` (L52-56). Reference code `TRV-HP-921` is hardcoded. |
| **Marketplace Quote Comparison** | `apps/web/src/app/my-trip/page.tsx` | **MOCK DATA** | Displays static array `competingBids` (L22-90). Does not query `marketplace_bids` table by `enquiryId`. |
| **Agency Authentication (Login)** | `apps/web/src/app/(auth)/login/page.tsx` | **MOCK DATA** | `handleSubmit` executes `setTimeout(() => router.push('/dashboard'), 600)` (L20-25). No password check, no token. |
| **Agency Registration** | `apps/web/src/app/(auth)/register/page.tsx` | **MOCK DATA** | `handleRegister` executes `setTimeout(() => router.push('/dashboard'), 700)` (L26-30). No DB insert. |
| **Password Reset** | `apps/web/src/app/(auth)/reset-password/page.tsx` | **MOCK DATA** | `handleSubmit` sets local boolean `submitted = true` (L11-14). No email dispatch. |
| **Agency Operations Dashboard** | `apps/web/src/app/dashboard/page.tsx` | **MOCK DATA** | Hardcoded metrics (₹4,82,500 bookings, 14 leads) and static task list (L23-27). |
| **CRM Lead Funnel** | `apps/web/src/app/crm/page.tsx` | **MOCK DATA** | 3 static leads in `initialLeads` (L37-70). Creating a lead pushes to local state; lost on refresh. |
| **Customer List** | `apps/web/src/app/customers/page.tsx` | **MOCK DATA** | 3 static customers in `initialCustomers` (L20-50). |
| **Costing Page Quotation Save** | `apps/web/src/app/costing/page.tsx` | **MOCK DATA** | `handleConvertToBooking` uses query parameters `router.push('/bookings?customer=...')` (L108-112); does not insert to `quotations` or `bookings`. |
| **Quotations Management** | `apps/web/src/app/quotations/page.tsx` | **MOCK DATA** | Static array `initialQuotations` (L21-50). |
| **Bookings Management** | `apps/web/src/app/bookings/page.tsx` | **MOCK DATA** | Static array `initialBookings` (L30-65). |
| **Finance & Ledger** | `apps/web/src/app/finance/page.tsx` | **MOCK DATA** | Static array `initialTransactions` (L30-65). |
| **Suppliers Directory** | `apps/web/src/app/suppliers/page.tsx` | **MOCK DATA** | Static array `initialSuppliers` (L25-55). |
| **Tour Packages Manager** | `apps/web/src/app/packages/page.tsx` | **MOCK DATA** | Static array `initialPackages` (L25-60). |
| **Analytics Dashboard** | `apps/web/src/app/analytics/page.tsx` | **MOCK DATA** | Static charts and metrics. |
| **Platform Super Admin** | `apps/web/src/app/admin/page.tsx` | **MOCK DATA** | Static array `platformAgencies` (L25-60). |

---

## 5. Incomplete Features

| Feature | Missing Elements | Impact |
| :--- | :--- | :--- |
| **AI Itinerary Persistence** | The AI generates itineraries via API, but there is no mechanism to save the generated itinerary into `public.itineraries` or `public.itinerary_days`. | Agency must re-generate or copy-paste text manually. |
| **Costing to Quotation Pipeline** | Decimal calculation works, but clicking "Export PDF" or "Save" has no handler; does not generate a record in `public.quotations`. | Agencies cannot send stored quotation links or PDFs to travellers. |
| **Marketplace-to-CRM Lead Bridge** | Marketplace enquiries do not create corresponding entries in `public.leads` for matched agencies. | Agencies have no way of knowing a customer enquiry exists. |
| **Agency Profile Pages** | `/agencies` lists agencies, but clicking on an agency does not open a dedicated profile (`/agencies/[slug]`). | Travellers cannot review fleet photos, licenses, or reviews. |
| **WhatsApp Webhook / Direct Notification** | The site uses static `https://wa.me/...` links with pre-filled text. No automated webhook or WhatsApp Business API alerts exist. | Operators must manually monitor inbound WhatsApp chats. |

---

## 6. Backend Integration Status

```
[Browser / Frontend Client]
         │
         ├── POST /api/ai/itinerary/generate ────► [NVIDIA AI NIM / Fallback] (CONNECTED)
         ├── POST /api/costing/calculate    ────► [@travetic/shared]         (CONNECTED)
         │
         └── Database Calls ────────────────────► [PostgreSQL / Supabase]     (DISCONNECTED)
                                                  (No client, no env vars, no queries)
```

1. **API Endpoints Implemented:** 2 (`/api/ai/itinerary/generate`, `/api/costing/calculate`).
2. **API Endpoints Missing:**
   - `/api/enquiries` (Enquiry submission & agency matching)
   - `/api/enquiries/[id]/bids` (Agency quotation bidding)
   - `/api/crm/leads` (Lead CRUD & stage transitions)
   - `/api/crm/customers` (Customer ledger)
   - `/api/quotations` (Quotation generation & PDF export)
   - `/api/bookings` (Booking conversion & payment logging)
   - `/api/auth/session` (Session & tenancy validation)
3. **Server Actions:** None exist in the repository (`'use server'` count = 0).
4. **Middleware:** No Next.js middleware file (`middleware.ts`) exists in `apps/web/src`.

---

## 7. Supabase Readiness

| Component | Status | Finding / Evidence |
| :--- | :--- | :--- |
| **Client Library Installation** | **NOT IMPLEMENTED** | `@supabase/supabase-js` is not in `apps/web/package.json`. |
| **Client Helper Files** | **NOT IMPLEMENTED** | No `createClient()` or SSR auth helpers exist in `apps/web/src`. |
| **Environment Configuration** | **NOT IMPLEMENTED** | `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not configured in `apps/web/.env.local`. |
| **Database Schema** | **IMPLEMENTED** | `supabase/migrations/20261104000000_initial_schema.sql` (693 lines) defines all 35 required multi-tenant and marketplace tables. |
| **Row Level Security (RLS)** | **IMPLEMENTED (SQL only)** | RLS is enabled on all tables in SQL with helper functions (`has_org_access`, `current_user_org_ids`). However, since no queries run through Supabase auth, RLS is currently unexercised at runtime. |
| **Seed Data** | **IMPLEMENTED** | `supabase/seed.sql` populates 3 subscription plans, 6 Himachal circuits (Manali, Shimla, Dharamshala, Karsog, Spiti, Jibhi), and 1 sample agency. |
| **Storage Buckets** | **NOT IMPLEMENTED** | No storage buckets (e.g. `quotation-pdfs`, `agency-logos`, `vehicle-permits`) are provisioned in SQL or config. |

---

## 8. Security Risks

### Critical Severity

1. **Unprotected Agency Operations Routes (Missing Authorization Guard)**
   - **Path:** `apps/web/src/app/dashboard/page.tsx`, `/crm`, `/costing`, `/finance`, `/admin`
   - **Risk:** Any unauthenticated browser can navigate directly to internal agency dashboards, financial figures, customer names, and super-admin panels. There is no Next.js `middleware.ts` to redirect unauthenticated visitors to `/login`.

2. **Unauthenticated Public AI API Endpoint (Key Exhaustion Vector)**
   - **Path:** `apps/web/src/app/api/ai/itinerary/generate/route.ts`
   - **Risk:** The route accepts `POST` requests from anywhere without authentication, CSRF tokens, or rate limiting. Malicious actors or bots can flood this endpoint and deplete the configured NVIDIA AI API credits.

### High Severity

3. **Absence of Server-Side Tenant Isolation in Application Code**
   - **Path:** `apps/web/src/app/crm/page.tsx`, `/customers/page.tsx`, etc.
   - **Risk:** While SQL migrations have `tenant_id` / `organization_id` foreign keys and RLS rules, the web frontend contains no concept of the active `organization_id`. When real database queries are added, failure to pass authenticated Supabase session context could cause cross-tenant data leakage if queries use service role keys or bypass RLS.

4. **Plaintext Traveller Data on Public URLs**
   - **Path:** `apps/web/src/app/plan/page.tsx`, `apps/web/src/app/my-trip/page.tsx`
   - **Risk:** Traveller phone numbers and names are handled without hashing or tokenized privacy controls. An enquiry share link must rely strictly on high-entropy tokens (`share_token`) so travellers cannot view another customer's contact details or agency bids by guessing sequential IDs.

---

## 9. Lead Generation Readiness Audit

The core business objective of Travetic is: *"Travel agencies ko consistent, relevant aur genuine customers provide karna, aur travellers ko unki requirements ke according best travel options discover karne mein help karna."*

Here is the operational readiness across the entire 9-step lead lifecycle:

| Step | Requirement | Status | Current Reality in Code |
| :---: | :--- | :---: | :--- |
| **1** | Traveller Enquiry Submission | **PARTIALLY IMPLEMENTED** | Form UI on `/plan` collects complete travel details, but submit executes a client-side `setTimeout` timer. Nothing is written to the database. |
| **2** | Lead Storage & Validation | **NOT IMPLEMENTED** | SQL table `marketplace_enquiries` exists in migration, but no server action or API route exists to validate and insert the enquiry. |
| **3** | Duplicate Detection | **NOT IMPLEMENTED** | No logic exists to check if the same phone number submitted an enquiry for the same destination within the last 48 hours. |
| **4** | Lead Qualification Scoring | **NOT IMPLEMENTED** | No scoring logic exists to evaluate intent (budget-to-duration ratio, valid travel dates, verified phone). |
| **5** | Agency Matching Engine | **NOT IMPLEMENTED** | Documented in `docs/ARCHITECTURE.md` (match by destination circuit, fleet category, max 3 agencies), but zero lines of algorithmic matching code exist in the codebase. |
| **6** | Lead Distribution | **NOT IMPLEMENTED** | No mechanism exists to deliver matched enquiries into agency CRM inboxes or trigger agency SMS/WhatsApp alerts. |
| **7** | Agency Response & Bidding | **NOT IMPLEMENTED** | Agency dashboard has no interface to view incoming marketplace enquiries or submit competitive quotations against them. |
| **8** | Quotation Submission | **NOT IMPLEMENTED** | `marketplace_bids` table exists in SQL, but agency cannot submit custom bids with vehicles, hotel tiers, and pricing. |
| **9** | Traveller Quote Comparison | **PARTIALLY IMPLEMENTED** | `/my-trip` has responsive UI tabs, matrix table, and WhatsApp buttons, but displays hardcoded bids (`bid-1`, `bid-2`, `bid-3`) regardless of `enquiryId`. |

**Verdict on Lead Generation:** The system is **NOT YET OPERATIONAL** for real customer acquisition. The UI mockup is complete, but the transactional engine (storage, matching, distribution, bidding) is entirely unbuilt.

---

## 10. Comprehensive Feature Status Matrix

| Component / Module | Sub-Feature | Status | Evidence File Path |
| :--- | :--- | :---: | :--- |
| **Marketplace (B2C)** | Destination Browsing | **MOCK DATA** | `apps/web/src/app/explore/page.tsx` (L20-99) |
| | Category Filter Chips | **IMPLEMENTED** | `apps/web/src/app/explore/page.tsx` (L105-111) |
| | Agency Directory Listing | **MOCK DATA** | `apps/web/src/app/agencies/page.tsx` (L18-63) |
| | Dynamic Agency Profile | **NOT IMPLEMENTED** | No `apps/web/src/app/agencies/[slug]` route |
| | Trip Planner Form UI | **IMPLEMENTED** | `apps/web/src/app/plan/page.tsx` (L160-350) |
| | Trip Enquiry DB Insertion | **NOT IMPLEMENTED** | `apps/web/src/app/plan/page.tsx` (L52-56) |
| | Quote Comparison UI | **IMPLEMENTED** | `apps/web/src/app/my-trip/page.tsx` (L140-330) |
| | Quote Comparison Dynamic Data | **NOT IMPLEMENTED** | `apps/web/src/app/my-trip/page.tsx` (L22-90) |
| **Agency Platform (B2B)** | Agency Registration UI | **IMPLEMENTED** | `apps/web/src/app/(auth)/register/page.tsx` |
| | Agency Registration DB Insert | **NOT IMPLEMENTED** | `apps/web/src/app/(auth)/register/page.tsx` (L26-30) |
| | Agency Login Auth Flow | **NOT IMPLEMENTED** | `apps/web/src/app/(auth)/login/page.tsx` (L20-25) |
| | Route Authentication Guard | **NOT IMPLEMENTED** | No `middleware.ts` in `apps/web/src` |
| | Operations Dashboard | **MOCK DATA** | `apps/web/src/app/dashboard/page.tsx` (L23-27) |
| | CRM Lead Pipeline UI | **IMPLEMENTED** | `apps/web/src/app/crm/page.tsx` (L150-320) |
| | CRM Lead Persistence | **NOT IMPLEMENTED** | `apps/web/src/app/crm/page.tsx` (L37-70) |
| | AI Itinerary Generator API | **IMPLEMENTED** | `apps/web/src/app/api/ai/itinerary/generate/route.ts` |
| | AI Itinerary Frontend Call | **IMPLEMENTED** | `apps/web/src/app/itineraries/page.tsx` (L89) |
| | AI Itinerary DB Storage | **NOT IMPLEMENTED** | `apps/web/src/app/itineraries/page.tsx` (L104-116) |
| | Decimal Costing Math Engine | **IMPLEMENTED** | `packages/shared/src/decimal.ts` (100% test pass) |
| | Costing UI & Sliders | **IMPLEMENTED** | `apps/web/src/app/costing/page.tsx` (L250-370) |
| | Quotation PDF / DB Generation | **NOT IMPLEMENTED** | `apps/web/src/app/costing/page.tsx` (L108-112) |
| | Bookings Management | **MOCK DATA** | `apps/web/src/app/bookings/page.tsx` |
| | Customer Directory | **MOCK DATA** | `apps/web/src/app/customers/page.tsx` |
| | Suppliers Hub | **MOCK DATA** | `apps/web/src/app/suppliers/page.tsx` |
| | Finance & Ledger | **MOCK DATA** | `apps/web/src/app/finance/page.tsx` |
| | Platform Admin Panel | **MOCK DATA** | `apps/web/src/app/admin/page.tsx` |
| **Lead Engine** | Lead Qualification Algorithm | **NOT IMPLEMENTED** | Missing backend module |
| | 3-Agency Matching Engine | **NOT IMPLEMENTED** | Missing backend module |
| | Agency Bid Submission UI | **NOT IMPLEMENTED** | Missing in agency dashboard |
| | Enquiry Status Tracking | **NOT IMPLEMENTED** | Missing backend API |

---

## 11. Files Requiring Modification

To transition Travetic from a frontend prototype into a functioning marketplace and agency operating system, the following files will require modification:

### High Priority (Foundational Backend & Auth)

1. `apps/web/package.json` — Install `@supabase/supabase-js` and `@supabase/ssr`.
2. `apps/web/.env.local` — Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. `apps/web/src/lib/supabase/client.ts` *(new)* — Browser Supabase client helper.
4. `apps/web/src/lib/supabase/server.ts` *(new)* — Server-side cookie-aware Supabase client.
5. `apps/web/src/middleware.ts` *(new)* — Next.js session validation and route protection for `/dashboard/*`, `/crm/*`, `/admin/*`.
6. `apps/web/src/app/(auth)/login/page.tsx` — Replace `setTimeout` with `supabase.auth.signInWithPassword()`.
7. `apps/web/src/app/(auth)/register/page.tsx` — Replace `setTimeout` with `supabase.auth.signUp()` + organization creation.

### High Priority (Lead Generation Engine)

8. `packages/schemas/src/index.ts` — Add Zod validation schemas for `marketplaceEnquirySchema` and `marketplaceBidSchema`.
9. `apps/web/src/app/api/enquiries/route.ts` *(new)* — Endpoint to receive traveller enquiries, validate, check duplicates, write to `marketplace_enquiries`, trigger agency matching, and return `share_token`.
10. `apps/web/src/lib/matching/agencyMatcher.ts` *(new)* — Algorithmic matching logic (destination circuit, fleet capacity, review score, max 3 agencies).
11. `apps/web/src/app/plan/page.tsx` — Replace `setTimeout` with `fetch('/api/enquiries')` and navigate to `/my-trip?token=${share_token}`.
12. `apps/web/src/app/my-trip/page.tsx` — Replace static `competingBids` with dynamic fetch from `marketplace_bids` filtered by `share_token`.
13. `apps/web/src/app/crm/page.tsx` — Replace static `initialLeads` with real query to `public.leads` filtered by `organization_id`.

### Medium Priority (Agency Operations Persistence)

14. `apps/web/src/app/itineraries/page.tsx` — Add "Save Itinerary to DB" action to write to `itineraries` and `itinerary_days`.
15. `apps/web/src/app/costing/page.tsx` — Add "Save Quotation" action to write to `quotations` and `quotation_items`.
16. `apps/web/src/app/customers/page.tsx` — Connect to `public.customers` table.
17. `apps/web/src/app/suppliers/page.tsx` — Connect to `public.suppliers` table.

---

## 12. Dependencies and Blockers

| Dependency / Blocker | Type | Impact | Resolution Requirement |
| :--- | :---: | :--- | :--- |
| **Supabase Instance Availability** | Infrastructure | Cannot execute real DB queries or auth without an active Supabase project URL and anon key. | Either local Supabase CLI (`supabase start`) or a hosted Supabase project must be provided in `.env.local`. |
| **`@supabase/supabase-js` missing** | Package | Monorepo cannot import Supabase SDK. | Must be added to `apps/web/package.json` and installed via `pnpm install`. |
| **NVIDIA API Rate Limiting** | AI API | `/api/ai/itinerary/generate` is vulnerable to rate limits and key exhaustion. | Add Upstash Redis rate limiting or in-memory token bucket to the API route. |
| **Agency Supply Cold-Start** | Business Logic | The 3-agency matching engine requires at least 3 active agencies in the database per Himachal circuit (e.g. Manali, Spiti). | Seed data must contain at least 6-9 realistic partner agencies with specific destination tags. |

---

## 13. Recommended Development Sequence

To build out Travetic safely without regressing any working UI or mobile UX improvements, development should proceed in the following 5 strict phases:

```
┌─────────────────────────────────────────────────────────────┐
│ Phase 1: Database Client & Auth Foundation                   │
│ • Install @supabase/ssr & @supabase/supabase-js             │
│ • Configure server/client Supabase helpers                  │
│ • Implement middleware.ts for route protection              │
│ • Connect /login & /register to Supabase Auth               │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ Phase 2: Core Lead Generation & Distribution Engine          │
│ • Add marketplaceEnquirySchema in @travetic/schemas         │
│ • Build POST /api/enquiries with duplicate detection        │
│ • Wire /plan form to persist real enquiries                 │
│ • Implement 3-agency matching algorithm                     │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ Phase 3: Agency Inbound Leads & Quotation Bidding            │
│ • Display matched marketplace enquiries inside Agency CRM   │
│ • Build agency bid creation modal / action                  │
│ • Wire /my-trip to dynamically load bids by share_token     │
│ • Pre-fill WhatsApp links with actual agency contact phone  │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ Phase 4: Agency Operations & Ledger Persistence              │
│ • Persist AI itineraries to public.itineraries              │
│ • Persist Costing outputs to public.quotations              │
│ • Wire Customers, Suppliers, and Bookings tables            │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│ Phase 5: Security Hardening & Rate Limiting                  │
│ • Add rate limiting to /api/ai/itinerary/generate           │
│ • Validate RLS policies against active organization_id      │
│ • Add audit logging for sensitive customer phone views      │
└─────────────────────────────────────────────────────────────┘
```

---

## 14. Audit Sign-Off & Verification

This audit was conducted strictly via static code inspection, build verification, and runtime log inspection.
- **Working files modified during audit:** 0
- **Working files deleted during audit:** 0
- **Supabase migrations executed during audit:** 0
- **Git commits pushed:** 0
- **Secret values exposed:** 0

*The repository is in a clean, stable state with all mobile UX improvements intact.*
