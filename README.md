# Travetic (v1.0)
> **AI-Powered Travel Business Operating System**  
> Designed for independent travel agencies, tour operators, and destination management companies.

[![CI](https://github.com/travetic/travetic/actions/workflows/ci.yml/badge.svg)](https://github.com/travetic/travetic/actions)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)](https://tailwindcss.com/)

---

## 🌟 Overview

Travetic is a multi-tenant B2B SaaS platform that replaces fragmented spreadsheets, chat apps, and manual paperwork with a unified operating system. Starting with the Himachal Pradesh travel corridor (Shimla, Manali, Kullu, Dharamshala, Spiti, Karsog), Travetic streamlines:

- **Multi-Tenant CRM & Lead Pipelines**: Ingestion, stages (New, Contacted, Qualified, Quoted, Won, Lost), follow-up task tracking, customer timelines.
- **Hybrid AI Travel Planner**: Context-aware RAG itinerary generation using curated regional knowledge & agency-specific supplier rates.
- **Decimal-Safe Costing & Quotation Engine**: Accurate profit margin calculations, tax configurations, PDF proposals, and shareable links.
- **Supplier & Inventory Hub**: Centralized database for hotels, homestays, taxi operators, and local guides with negotiated agency rates.
- **Bookings & Payment Tracking**: Booking lifecycle, advance payments, balance tracking, supplier payouts, and financial dashboards.
- **Super Admin & Tenant Isolation**: Strict PostgreSQL Row Level Security (RLS) guaranteeing total cross-tenant boundary isolation.

---

## 🏗️ Repository Architecture

```text
travetic/
├── apps/
│   └── web/                   # Next.js App Router application (Marketing + Agency SaaS App)
│       ├── public/            # Static assets, branding, destination imagery
│       └── src/
│           ├── app/           # App router: (marketing), (auth), dashboard, crm, etc.
│           ├── components/    # Reusable UI primitives, forms, layouts, tables
│           ├── features/      # Feature-sliced modules (crm, ai-planner, finance, etc.)
│           ├── server/        # Server domain services, repos, tenant auth checks
│           ├── lib/           # Supabase client, AI provider abstraction, PDF utils
│           ├── hooks/         # Custom React hooks
│           ├── i18n/          # English, Hindi, Hinglish dictionaries
│           └── types/         # Web-specific type declarations
├── packages/
│   ├── shared/                # Decimal math, currency formatters, date utilities
│   ├── schemas/               # Zod validation schemas for API & forms
│   └── types/                 # Database entity types & multi-tenant contracts
├── supabase/
│   ├── migrations/            # Versioned SQL migrations with strict RLS
│   ├── seed.sql               # Curated Himachal destinations, suppliers & roles
│   └── config.toml            # Local Supabase CLI configuration
├── docs/                      # Architectural specs, database schema, PRD, security
└── .github/workflows/         # CI/CD pipelines
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `>= 20.0.0` (Tested on Node.js 24)
- **pnpm**: `>= 9.0.0` (Recommended: `pnpm 11+`)
- **Supabase CLI** (optional for local DB emulation) or a PostgreSQL database

### 1. Installation
Clone the repository and install dependencies:
```bash
pnpm install
```

### 2. Environment Setup
Copy the environment template and populate credentials:
```bash
cp .env.example .env.local
```

### 3. Database Migration
Apply the PostgreSQL migrations to your database:
```bash
# Using Supabase CLI
supabase db reset
# Or directly via pnpm script
pnpm run db:migrate
```

### 4. Running the Development Server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🧪 Testing & Quality

- **Linting & Code Style**: `pnpm lint`
- **Type Checking**: `pnpm typecheck`
- **Unit & Integration Tests**: `pnpm test`

---

## 🔒 Security & Tenant Isolation

1. **Row Level Security (RLS)**: Every tenant-owned table enforces `organization_id` membership validation.
2. **Server-Side Privileges**: Supabase `service_role` and AI provider secret keys are strictly maintained on the server runtime.
3. **Decimal Safety**: All costing, margin, and quotation calculations use arbitrary-precision decimal representations to eliminate IEEE-754 floating-point rounding errors.

---

## 📄 License & Intellectual Property
Copyright © 2026 Travetic. All rights reserved.
Commercial proprietary software. Unauthorized reproduction, transfer, or distribution is strictly prohibited.
