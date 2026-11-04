# Travetic API Specification

## 1. Overview
Travetic uses Next.js Route Handlers (`apps/web/src/app/api/...`) conforming to RESTful standards and returning consistent JSON envelopes:

```typescript
// Standard Success Response
{
  "success": true,
  "data": { ... },
  "meta": { "page": 1, "total": 100 } // optional pagination
}

// Standard Error Response
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED" | "NOT_FOUND" | "VALIDATION_ERROR" | "TENANT_MISMATCH",
    "message": "Human readable error description",
    "details": [ ... ]
  }
}
```

---

## 2. Authentication & Tenant Context
- Header: `Authorization: Bearer <Supabase_JWT>` or HTTP-only session cookie.
- Every agency-scoped request resolves `organization_id` from the authenticated user's active membership in `public.memberships`.
- Cross-tenant requests return `403 Forbidden`.

---

## 3. Endpoints

### 3.1 Authentication & Tenancy
- `POST /api/auth/register` — Register agency owner + initialize organization.
- `GET  /api/organizations/current` — Get current active organization profile & settings.
- `PUT  /api/organizations/current` — Update organization profile (logo, name, GSTIN, currency).
- `POST /api/organizations/invitations` — Invite team member with role (`admin`, `sales`, `operations`, `accountant`).
- `GET  /api/organizations/members` — List agency members and pending invites.

### 3.2 CRM & Leads
- `GET    /api/crm/leads` — List leads (filters: stage, assigned_to, search, date range).
- `POST   /api/crm/leads` — Create new lead + auto-create or link customer.
- `GET    /api/crm/leads/:id` — Lead details, activity timeline, and follow-up tasks.
- `PATCH  /api/crm/leads/:id` — Update lead stage, notes, or assigned agent.
- `POST   /api/crm/leads/:id/tasks` — Create follow-up task.
- `GET    /api/crm/customers` — List customers with contact info and lifetime value.
- `POST   /api/crm/customers` — Create customer profile.

### 3.3 AI Travel Planner
- `POST /api/ai/itinerary/generate` — Generate day-wise itinerary using RAG + Himachal travel knowledge.
- `POST /api/ai/itinerary/regenerate-day` — Regenerate a single day with modified preferences.
- `POST /api/ai/assistant/query` — Natural language agency query ("show pending payments this week").

### 3.4 Tour Packages & Suppliers
- `GET    /api/packages` — List tour packages.
- `POST   /api/packages` — Create package template.
- `GET    /api/suppliers` — List suppliers (hotels, homestays, taxis, guides).
- `POST   /api/suppliers` — Add supplier with negotiated contract rates.
- `GET    /api/destinations` — Curated Himachal destinations, circuits, and attractions.

### 3.5 Costing & Quotations
- `POST /api/costing/calculate` — Decimal-safe calculation of package cost, markup, margins, and taxes.
- `POST /api/quotations` — Create quotation snapshot from itinerary + package.
- `GET  /api/quotations/:id` — Retrieve quotation details and pricing breakdown.
- `POST /api/quotations/:id/pdf` — Render & return downloadable PDF proposal.
- `GET  /api/quotations/public/:shareToken` — Public view for customer proposal.

### 3.6 Bookings & Finance
- `POST /api/bookings` — Convert approved quotation into a booking with reference number.
- `GET  /api/bookings` — List bookings by status (`Draft`, `Pending`, `Confirmed`, `In Progress`, `Completed`, `Cancelled`).
- `POST /api/finance/payments` — Record customer payment (Advance, Balance, Mode, Reference).
- `GET  /api/finance/summary` — Financial summary (Total revenue, Outstanding dues, Supplier payouts, Net margin).
