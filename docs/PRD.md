# TRAVETIC — Product Requirements Document & Technical Blueprint
**Version:** 1.0  
**Date:** 4 November 2026  
**Domain:** travetic.com  
**Category:** Travel Technology / B2B SaaS  
**Product:** AI-Powered Travel Business Operating System  
**Initial Market:** Himachal Pradesh, India  
**Launch Strategy:** Public Self-Service Launch

---

## 1. Executive Summary

Travetic is a multi-tenant, AI-powered SaaS platform designed for travel agencies and tour operators. It centralizes customer management, travel enquiries, AI itinerary generation, tour package costing, quotations, bookings, supplier management and payment tracking.

The platform aims to replace fragmented workflows involving spreadsheets, messaging applications and manual documentation.

### Product Vision
Become the preferred AI-powered operating system for independent travel agencies, starting in Himachal Pradesh and expanding across India.

### Mission
Help travel agencies spend less time managing repetitive operations and more time serving customers and growing their business.

### Value Proposition
- Generate customized itineraries using AI.
- Prepare professional quotations quickly.
- Manage customers and enquiries centrally.
- Track bookings and payments.
- Calculate tour package costs and margins.
- Operate an entire travel business from one dashboard.

---

## 2. Target Users

### Primary Users
1. Small travel agency owners.
2. Independent tour operators.
3. Destination management companies (DMCs).
4. Local travel planners.

### Secondary Users
1. Sales executives.
2. Operations executives.
3. Accountants.
4. Agency administrators.

### Geographic Rollout
- **Phase 1**: Karsog, Mandi, Shimla, Kullu, Manali.
- **Phase 2**: Dharamshala, Dalhousie, Spiti and other Himachal destinations.
- **Phase 3**: Pan-India.
- **Phase 4**: International markets.

---

## 3. Core Problems & Solutions

| Problem | Travetic Solution |
|---|---|
| Manual customer records | Centralized CRM |
| Repetitive itinerary creation | AI itinerary generator |
| Manual quotation preparation | Automated proposal builder |
| Scattered supplier pricing | Supplier database |
| Booking tracking difficulties | Booking management |
| Payment confusion | Financial tracking |
| Missed customer follow-ups | Reminders and automation |
| Lack of business insights | Analytics dashboard |

---

## 4. Product Modules

### Module 1: Authentication & Agency Management
- Public registration.
- Email verification.
- Login and logout.
- Password recovery.
- Agency profile.
- Agency logo and branding.
- Team invitations.
- Role-based permissions.
- Subscription management.

### Module 2: CRM & Lead Management
- Create and update customer profiles.
- Store contact information.
- Create travel enquiries.
- Record destination preferences.
- Store travel dates and budgets.
- Lead stages: `New`, `Contacted`, `Qualified`, `Quoted`, `Won`, `Lost`.
- Follow-up reminders.
- Lead source tracking.
- Customer activity timeline.

### Module 3: AI Travel Planner
**Inputs:** Starting location, destination, dates, duration (days), adults/children, budget, transport preferences, accommodation preferences, interests, special requirements.  
**Outputs:** Day-wise itinerary, suggested destinations, activities, travel sequence, approximate duration, accommodation categories, estimated expenses, alternative itineraries.  
- AI output must be editable and saved with version history.
- Distinguishes clearly between AI suggestions, agency-verified data, and confirmed supplier availability.

### Module 4: Tour Package Management
- Create and edit packages.
- Package categories, destination associations, duration.
- Included/excluded services.
- Hotel and transport options.
- Package templates (internal and public descriptions).

### Module 5: Costing Engine
- Components: Accommodation, Transportation, Meals, Activities, Guide charges, Other expenses, Discounts, Taxes.
- Formulas:
  - $\text{Total Cost} = \sum \text{Cost Components}$
  - $\text{Selling Price} = \text{Total Cost} + \text{Markup}$
  - $\text{Profit} = \text{Selling Price} - \text{Total Cost}$
  - $\text{Margin Percentage} = (\text{Profit} / \text{Selling Price}) \times 100$
- **Decimal Safety:** All monetary calculations must use arbitrary-precision decimal-safe arithmetic (not binary floating-point).
- Tax engine configurable for Indian GST (e.g. 5% tour operator GST or split CGST/SGST/IGST).

### Module 6: Quotation & Proposal Builder
- Select customer, itinerary, package, add pricing, apply discounts, terms & conditions.
- Generate downloadable PDF and create shareable proposal links.
- Quotation versions must preserve historical snapshots.
- Requires explicit agency action to approve/convert into a booking.

### Module 7: Booking Management
- Statuses: `Draft`, `Pending`, `Confirmed`, `In Progress`, `Completed`, `Cancelled`.
- Booking reference code, customer details, traveller manifest, travel dates, linked itinerary, linked quotation, supplier allocations, cancellation notes.

### Module 8: Finance & Payments
- Customer payment records (advance, remaining balance).
- Supplier payment records and payouts.
- Invoice generation and refund records.
- Outstanding balance reports and package profitability.
- *Note:* v1.0 tracks payments; does not hold custody of funds.

### Module 9: Supplier Management
- Vendors: Hotels, Homestays, Taxi operators, Activity providers, Local guides, Restaurants.
- Rates: Agency-negotiated prices, location, verified status, availability notes.

### Module 10: AI Business Assistant
- Natural language queries for leads, bookings, pending payments, itinerary generation, summaries.
- Consequential financial or booking operations require explicit confirmation.

### Module 11: Analytics
- Enquiries, conversion rate, bookings, revenue, outstanding payments, gross margin, top destinations, monthly run-rate.

### Module 12: Platform Super Admin
- Agency lifecycle, user memberships, plan limits, AI token usage, system health, audit logs.
