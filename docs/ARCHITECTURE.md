# Travetic Technical Architecture (v2.0)
## Two-Sided Marketplace & AI-Powered Operating System

## 1. System Topology

Travetic is engineered as a **Modular Monolith** using Next.js 15 App Router, TypeScript, PostgreSQL (Supabase), and pgvector. It serves two interconnected audiences through dedicated experiences backed by a unified database.

```text
                                  TRAVETIC.COM
                                        │
        ┌───────────────────────────────┴───────────────────────────────┐
        ▼                                                               ▼
 TRAVETIC EXPLORE (B2C)                                      TRAVETIC PARTNER (B2B)
 ──────────────────────                                      ──────────────────────
 • /explore (Marketplace)                                    • /partners (Agency Landing)
 • /plan (Trip Enquiry & AI)                                 • /dashboard (Agency OS)
 • /agencies (Verified Directory)                            • /crm (Marketplace Leads)
 • /my-trip/[id] (Quote Comparison)                          • /costing (Quotation & Bidding)
        │                                                               │
        └───────────────────────────────┬───────────────────────────────┘
                                        │
                                        ▼
                           TRAVETIC INTELLIGENCE (AI)
                           ──────────────────────────
                           • LLM Adapter (NVIDIA / Gemini)
                           • Himachal Mountain Rules Engine
                           • Multi-Agency Matching Algorithm
                           • Lead Intent Qualification
                                        │
                                        ▼
                              SERVER DOMAIN LAYER
                           ──────────────────────────
                           • Lead Distribution Service
                           • Decimal Costing Engine
                           • Quotation Snapshot Service
                           • RLS Security & Tenant Guard
                                        │
                                        ▼
                             POSTGRESQL 15 (SUPABASE)
                           ──────────────────────────
                           • Multi-Tenant Tables (RLS)
                           • Marketplace Enquiries & Bids
                           • Curated Himachal Knowledge Base
                           • pgvector Semantic Embeddings
```

---

## 2. Marketplace Matching & Lead Distribution Engine

When a traveller submits an enquiry on `/plan`:
1. **Validation & Intent Scoring**:
   - Phone verification (OTP or sanitization).
   - Intent assessment (budget vs duration feasibility check).
2. **Agency Matchmaker**:
   - Filter verified agencies whose operational circuit matches the destination (e.g. *Manali, Spiti, Karsog*).
   - Match vehicle fleet requirement (e.g., 4x4 needed for Spiti Valley in early May).
   - Limit distribution to **maximum 3 verified agencies** to prevent customer spam while giving the traveller choice.
3. **Quotation & Bidding**:
   - Matched agencies receive real-time notifications in their **Marketplace Leads Feed**.
   - Agencies submit customized quotations using Travetic's decimal-safe costing calculator.
   - The traveller compares all 3 quotes on their private portal (`/my-trip/[id]`).

---

## 3. Customer Privacy & Lead Protection Boundary
- **Anti-Spam Invariant**: A traveller's direct phone number and email are NOT blasted publicly. Only matched agencies that accept the lead and submit a quote can communicate regarding the specific trip.
- **Agency Data Isolation**: An agency cannot view the detailed costing, supplier contracts, or internal markups of competing agencies. Each quote is an isolated snapshot.
