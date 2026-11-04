# Travetic Security Architecture & Compliance

## 1. Multi-Tenant Isolation Guarantee
Multi-tenancy is enforced at the database layer via PostgreSQL **Row Level Security (RLS)**.

```sql
-- Standard Tenant Isolation Pattern
CREATE POLICY tenant_isolation_policy ON <table>
FOR ALL
TO authenticated
USING (
  organization_id IN (
    SELECT organization_id 
    FROM public.memberships 
    WHERE user_id = auth.uid() 
      AND status = 'active'
  )
)
WITH CHECK (
  organization_id IN (
    SELECT organization_id 
    FROM public.memberships 
    WHERE user_id = auth.uid() 
      AND status = 'active'
  )
);
```

### Key Isolation Invariants:
1. Every business query MUST include `organization_id`.
2. The `organization_id` provided in incoming API payloads is never blindly trusted; the server validates that the active session user holds an active membership for that organization.
3. Storage buckets (logos, quotation PDFs, receipts) enforce path prefixes matching `<organization_id>/...` with RLS check on the storage schema.

---

## 2. Role-Based Access Control (RBAC) Matrix

| Resource / Action | Owner | Admin | Sales | Operations | Accountant |
|---|:---:|:---:|:---:|:---:|:---:|
| Agency Billing & Plan Upgrade | ✅ | ❌ | ❌ | ❌ | ❌ |
| Invite/Remove Agency Members | ✅ | ✅ | ❌ | ❌ | ❌ |
| Manage Supplier Rates | ✅ | ✅ | 👁️ (View only) | ✅ | ❌ |
| Create / Edit Leads & Customers | ✅ | ✅ | ✅ | ✅ | ❌ |
| Generate AI Itineraries | ✅ | ✅ | ✅ | ✅ | ❌ |
| Create Quotations | ✅ | ✅ | ✅ | ✅ | ❌ |
| Confirm Bookings | ✅ | ✅ | ❌ | ✅ | ❌ |
| Record Customer Payments | ✅ | ✅ | ❌ | ❌ | ✅ |
| Record Supplier Expenses | ✅ | ✅ | ❌ | ✅ | ✅ |
| View Financial Reports & Margins | ✅ | ✅ | ❌ | ❌ | ✅ |
| Export Audit Logs | ✅ | ✅ | ❌ | ❌ | ❌ |

---

## 3. Credential & Secret Management
- **Client Bundling Restrictions**:
  - `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `RAZORPAY_KEY_SECRET` must NEVER be prefixed with `NEXT_PUBLIC_`.
  - Next.js build-time inspection asserts no secret environment variables leak into client JS bundles.
- **AI Safety & Tenant Leakage**:
  - Prompts do not leak private supplier negotiations across different agencies. RAG retrievals filter supplier records strictly by `organization_id`.

---

## 4. Audit Logging & Compliance (DPDP Act)
All consequential business operations write immutable records to `public.audit_logs`:
- Deletion or stage updates on Leads
- Creation, editing, or version overrides of Quotations
- Manual overrides of Costing and Markups
- Payment receipts, adjustments, and refunds
- Team membership invitations and revocations
