# Travetic Production Deployment Guide

## 1. Hosting Architecture
- **Web Application & API Handlers**: Vercel (Edge & Serverless Node.js 20+ runtime).
- **Database & Storage**: Managed Supabase PostgreSQL 15+ in AWS Mumbai (`ap-south-1`) for low latency in India (<50ms).
- **Domain**: `travetic.com` managed via Cloudflare / Vercel DNS.

---

## 2. Supabase Setup
1. Create a Supabase Project in `ap-south-1` (Mumbai).
2. Enable `pgvector` and `uuid-ossp` extensions:
   ```sql
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
   CREATE EXTENSION IF NOT EXISTS "vector";
   ```
3. Run the schema migrations from `supabase/migrations/20261104000000_initial_schema.sql`.
4. Apply Himachal seed data from `supabase/seed.sql`.
5. Create Storage Buckets:
   - `agency-logos` (Public read, authenticated write with tenant path prefix)
   - `quotation-docs` (Authenticated read/write with tenant path prefix)

---

## 3. Vercel Configuration
1. Connect GitHub repository `https://github.com/maidkhoon/travetic.git`.
2. Set Root Directory to `apps/web`.
3. Configure Environment Variables in Vercel project settings:
   - `NEXT_PUBLIC_APP_URL=https://travetic.com`
   - `NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`
   - `SUPABASE_SERVICE_ROLE_KEY=...`
   - `DEFAULT_AI_PROVIDER=gemini`
   - `GEMINI_API_KEY=...`
   - `RAZORPAY_KEY_ID=...`
   - `RAZORPAY_KEY_SECRET=...`
4. Set custom domains: `travetic.com`, `www.travetic.com`, `app.travetic.com`.
