# Travetic Technical Architecture

## 1. System Overview

Travetic is designed as a **Modular Monolith** using the Next.js App Router, TypeScript, and Supabase PostgreSQL. This maximizes developer velocity, simplifies transactional consistency, and ensures that all tenant-boundary checks and authorization rules are strictly enforced in one coherent application layer.

```text
                                 TRAVETIC.COM
                                       |
                                       v
                              NEXT.JS 15 (APP ROUTER)
                                       |
                  +--------------------+--------------------+
                  |                                         |
                  v                                         v
            PUBLIC MARKETING                            AGENCY APP
         (SEO, Pricing, Onboarding)              (Multi-Tenant B2B Workspace)
                  |                                         |
                  +--------------------+--------------------+
                                       |
                                       v
                               SERVER DOMAIN LAYER
        (Authorization, Organization Context, Decimal Costing, Event Audit)
                                       |
          +---------------+------------+------------+---------------+
          |               |                         |               |
          v               v                         v               v
     CRM SERVICE     FINANCE SERVICE            AI SERVICE      SUPPLIER SERVICE
     (Leads/Tasks)   (Invoices/Payments)        (RAG & Prompts) (Rates/Vendors)
          |               |                         |               |
          +---------------+------------+------------+---------------+
                                       |
                                       v
                           SUPABASE / POSTGRESQL 16
                                       |
                      +----------------+----------------+
                      |                                 |
                      v                                 v
          RELATIONAL DATA & RLS               PGVECTOR EMBEDDINGS
       (Tenant Isolation on org_id)       (Himachal Travel Knowledge)
```

---

## 2. Tenancy & Isolation Model

### Row-Level Security (RLS)
Every tenant-owned table in PostgreSQL includes an `organization_id` foreign key referencing `public.organizations(id)`. 

Access control is enforced at the database level:
- Queries automatically inspect the executing user's authenticated `auth.uid()`.
- Users must have an active record in `public.memberships` for that `organization_id`.
- Role checks (`owner`, `admin`, `sales`, `operations`, `accountant`) restrict operational domains (e.g. sales users cannot modify billing or agency subscription settings).

### Server Security Boundary
1. **Never Send Service Keys to Client**: Browser clients receive only public anon keys with standard user sessions. All elevated or cross-tenant tasks (like super-admin analytics or system webhooks) run through Next.js server Route Handlers using authenticated server clients.
2. **AI Provider Credentials**: Kept strictly server-side; calls to AI models are mediated by domain services that meter token usage and audit AI requests.

---

## 3. Decimal-Safe Arithmetic

Standard IEEE-754 floating-point operations in JavaScript (`0.1 + 0.2 = 0.30000000000000004`) lead to balance inaccuracies in financial systems. Travetic enforces decimal-safe calculations:
- Database: `NUMERIC(12, 2)` or integer cents/paise for all financial values.
- Shared package: `Decimal` arithmetic utilities (`@travetic/shared`) for calculating:
  - Component totals
  - Markups and margins
  - GST / tax splits
  - Balance dues and refunds

---

## 4. Hybrid AI Architecture

1. **Provider Abstraction**: Decouples business logic from specific models (Gemini, Claude, GPT).
2. **Knowledge Base (Himachal Regional Focus)**: Curated documents covering circuits like:
   - *Shimla - Karsog - Mandi*
   - *Kullu - Manali - Solang - Rohtang - Sissu - Atal Tunnel*
   - *Dharamshala - McLeod Ganj - Bir Billing - Dalhousie*
   - *Spiti Valley (Kaza, Tabo, Kibber, Chandratal)*
3. **Retrieval-Augmented Generation (RAG)**: Integrates curated destination facts + the agency's specific negotiated supplier rates into prompts.
4. **Structured JSON Validation**: All AI responses are validated against strict Zod schemas before being saved as editable drafts.
