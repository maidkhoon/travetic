# TRAVETIC — Product Requirements Document (PRD v2.0)
## Two-Sided AI-Powered Travel Marketplace & Operating System

**Domain:** travetic.com  
**Version:** 2.0 (Strategic Realignment: B2B2C Marketplace)  
**Date:** November 2026  
**Product Category:** AI-Powered Travel Marketplace & Agency Operating System  
**Tagline:** *Discover. Connect. Travel.*  
**Initial Market:** Himachal Pradesh, India (Shimla, Manali, Karsog, Spiti, Dharamshala, Kullu)  
**Expansion:** Pan-India (Phase 2) ➔ Global (Phase 3)

---

## 1. Executive Summary & Strategic Shift

Travetic is transitioning from a standalone agency SaaS into an **All-in-One Two-Sided Travel Platform**.

### The Core Problem:
- **For Travellers**: Discovering authentic, customized mountain trips is chaotic. OTAs (MakeMyTrip, Goibibo) offer cookie-cutter packages with hidden middleman fees, while finding genuine local operators on Instagram/Google is risky and unverified.
- **For Local Travel Agencies**: Customer acquisition cost (CAC) is soaring. Agencies struggle with low-intent leads, expensive Facebook/Google ads, and price wars, while wasting hours manually creating custom itineraries in WhatsApp and Word.

### The Solution:
Travetic bridges demand and supply by combining a **B2C Discovery Marketplace** with a **B2B Agency Operating System**, powered by a **Central AI Intelligence Engine**:
1. **Traveller submits trip requirements** or explores curated Himachal circuits.
2. **AI plans the trip & matches up to 3 verified local agencies** based on destination specialization, fleet capability, ratings, and budget fit.
3. **Agencies submit customized, transparent quotations** using Travetic's decimal-safe costing engine.
4. **Traveller compares offers, chooses the best agency, and books with confidence.**

---

## 2. Product Vision, Mission & Strategic Principles

### Vision
To build an intelligent global travel ecosystem where travellers discover verified, authentic mountain and leisure experiences, and local travel businesses acquire genuine customers effortlessly.

### Mission
Simplify travel discovery, itinerary planning, agency comparison, and booking through AI, verified local partnerships, and decimal-safe operational tooling.

### The Core Strategic Principle
> **"Agencies se subscription lene se pehle, Travetic ko unhe genuine, high-intent customers provide karke business value prove karni hogi."**
> If an agency pays ₹2,000/month, the platform must demonstrably deliver multiple times that value in confirmed bookings and qualified customer leads.

---

## 3. The 3 Interconnected Pillars

```text
                                TRAVETIC.COM
                                     │
           ┌─────────────────────────┼─────────────────────────┐
           ▼                         ▼                         ▼
   TRAVETIC EXPLORE         TRAVETIC INTELLIGENCE       TRAVETIC PARTNER
   (B2C Marketplace)             (AI Engine)          (B2B Agency OS)
   ─────────────────        ─────────────────────     ────────────────
   • Destination Guides     • Trip Planning AI        • Qualified Lead Feed
   • Curated Packages       • Agency Matching Alg.    • Proposal & Bidding
   • Public Enquiry Builder • Lead Intent Scoring     • CRM & Costing Engine
   • Agency Directory       • Quotation Assistant     • Booking & Payments
   • Quote Comparison Hub   • Mountain Transit Rules  • Verified Badge & Trust
```

### Pillar 1: Travetic Explore (B2C Marketplace)
- **Destination & Circuit Discovery**: Deep guides for Himachal circuits (Manali, Solang, Atal Tunnel, Spiti Valley, Karsog Valley, Shimla-Kufri, Dharamshala, Jibhi).
- **Public Trip Planning & Enquiry Engine**: Travellers specify starting point, destination, dates, traveler count, transport preference, and budget.
- **Agency Directory**: Public profiles of verified local agencies, customer reviews, photo portfolios, and certifications.
- **Quote Comparison Portal (`/my-trip/[enquiryId]`)**: Travellers review and compare up to 3 competing agency proposals side-by-side.

### Pillar 2: Travetic Intelligence (AI Engine)
- **Natural Language Trip Planner**: Parses unstructured requests into day-by-day itineraries.
- **Himachal Mountain Rules Engine**: Automatically factors in ghat transit speeds (25–35 km/h), Rohtang Pass Tuesday closures, high-altitude acclimatization, and seasonal weather alerts.
- **Intelligent Agency Matchmaker**: Routes enquiries to the most relevant verified partners (e.g., 4x4 Spiti expeditions route to Spiti specialists, luxury honeymooners route to vetted resort partners).
- **AI Lead Qualification**: Screens out spam, fake numbers, and unrealistic budgets before distributing leads to agencies.

### Pillar 3: Travetic Partner (B2B Agency Platform)
- **Marketplace Leads Inbox**: Real-time feed of qualified traveller enquiries matching agency capabilities.
- **Quick Bidding & Quotation Builder**: Create and submit transparent, decimal-safe quotes in minutes.
- **Agency Operating System**: Built-in CRM, pipeline tracking (*New ➔ Contacted ➔ Quoted ➔ Won*), booking management, supplier rate card database, and advance payment tracking.
- **Reputation Management**: Collect verified traveller reviews to climb marketplace search rankings.

---

## 4. End-to-End Customer & Agency Journey

```mermaid
sequenceDiagram
    autonumber
    actor T as Traveller (Demand)
    participant M as Travetic Explore
    participant AI as Travetic Intelligence
    participant A as Local Travel Agencies (Supply)
    participant B as Booking & Finance Engine

    T->>M: Explores destinations / submits trip enquiry
    M->>AI: Validates request & scores purchase intent
    AI->>AI: Matches up to 3 relevant verified agencies
    AI->>A: Distributes qualified lead to matched agencies
    A->>A: Customizes itinerary & calculates costing + margin
    A->>M: Submits competitive proposal & quote
    M->>T: Notifies traveller to compare offers on /my-trip
    T->>M: Reviews itineraries, inclusions & accepts best offer
    M->>B: Converts approved quote to Booking with Reference
    T->>B: Pays advance via secure UPI / Bank transfer
    B->>A: Disburses booking manifest & alerts suppliers
```

---

## 5. Revenue & Monetization Model

| Stream | Description | Pricing Model |
|---|---|---|
| **Qualified Lead Credits** | Agencies use credits to unlock customer contact details and submit quotes. | ₹150 – ₹350 per verified high-intent lead |
| **Partner Subscriptions** | Monthly SaaS tier including monthly lead credits, CRM, AI planner, and badge. | Starter (₹999/mo), Growth (₹2,499/mo), Pro (₹4,999/mo) |
| **Featured Marketplace Placement** | Sponsored placement on top destination pages (e.g. "Top Rated Manali Operator"). | Flat monthly placement fee |
| **Booking Commission (Phase 6+)** | Success fee on completed bookings once integrated payment gateway is active. | 3% – 5% commission on booking volume |

---

## 6. Two-Sided Marketplace Rollout: Phase 1 Himachal Strategy

- **Supply First (Agencies)**: Onboard 15–25 top-rated, verified local agencies in Manali, Shimla, Mandi, and Dharamshala. Provide free early-access lead credits.
- **Demand Follows (Travellers)**: Capture high-intent organic traffic via destination SEO pages, Himachal route guides, Instagram creators, and direct Google search.
- **Quality Over Quantity**: Focus on speed-to-quote (<3 hours) and traveller satisfaction ratings rather than thousands of inactive listings.
