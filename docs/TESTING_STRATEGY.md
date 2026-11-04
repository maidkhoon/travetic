# Travetic Testing Strategy & Quality Assurance

## 1. Testing Pyramid

```text
               / \
              /E2E\             (Playwright: 5 Critical Flows)
             /-----\
            / Integ \           (API Handlers, Supabase RLS, DB Policies)
           /---------\
          /   Unit    \         (Costing Engine, Decimal Math, Zod Schemas)
         /-------------\
```

---

## 2. Unit Testing Scope (`Vitest`)

1. **Decimal-Safe Financial Engine**:
   - `totalCost = sum(components)`
   - `sellingPrice = totalCost + markup`
   - `profit = sellingPrice - totalCost`
   - `marginPercentage = (profit / sellingPrice) * 100`
   - Zero-margin edge cases, negative discounts, fractional paise rounding (`ROUND_HALF_UP`).
2. **Tax Engine**:
   - Indian GST 5% composite tour operator scheme vs separate 18% transport/hotel splits.
3. **State Machine Transitions**:
   - Lead transitions (`New` -> `Contacted` -> `Qualified` -> `Quoted` -> `Won`/`Lost`).
   - Booking lifecycle (`Pending` -> `Confirmed` only with recorded advance or explicit manual action).
4. **Zod Validation**:
   - Form payloads and AI structured response schema validations.

---

## 3. Security & Multi-Tenancy Tests
1. **Cross-Tenant Boundary Test**:
   - Create Organization A and Organization B.
   - Insert customer under Organization A.
   - Attempt SELECT/UPDATE from an authenticated session belonging to Organization B.
   - Assert 0 rows returned and update denied.
2. **Role Permission Enforcement**:
   - Assert Sales user cannot update subscription billing or access gross profit analytics.

---

## 4. End-to-End Golden Path Test
1. Self-register new agency and create owner account.
2. Add customer "Rajesh Sharma" (+91 98160 12345).
3. Create Lead for 5-Day Manali & Solang trip with budget ₹45,000.
4. Run AI Planner to generate 5-day itinerary.
5. Create quotation with 20% margin + 5% GST.
6. Convert quotation to confirmed booking with reference `TRV-MAN-001`.
7. Record ₹15,000 UPI advance payment and assert remaining balance equals ₹32,250.
