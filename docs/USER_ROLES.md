# Travetic User Roles & Permissions

## 1. Agency Roles

### 1.1 Agency Owner (`owner`)
- **Profile**: Founder, Proprietor, or Managing Partner of the travel agency.
- **Responsibilities**: Oversees agency growth, configures agency branding, manages billing/subscriptions, sets base margin targets, and has full read/write access to all agency records.
- **Unique Capabilities**: Transfer ownership, cancel subscription, invite/remove administrators.

### 1.2 Agency Admin (`admin`)
- **Profile**: General Manager or Senior Operations Lead.
- **Responsibilities**: Oversees day-to-day operations, manages team members, configures supplier databases and master package templates.
- **Permissions**: Full operational and CRM permissions, except organization ownership and subscription plan cancellation.

### 1.3 Sales Executive (`sales`)
- **Profile**: Customer-facing agent dealing with new inquiries and quotation follow-ups.
- **Responsibilities**: Capture incoming leads, run AI itinerary planner, draft quotations, log customer communications, and schedule follow-ups.
- **Restricted From**: Viewing total agency net profit margins, managing global supplier contracts, or altering subscription settings.

### 1.4 Operations Executive (`operations`)
- **Profile**: Logistics and booking coordinator.
- **Responsibilities**: Convert approved quotations into confirmed bookings, issue supplier vouchers, coordinate taxi drivers, hotel check-ins, and local guides.
- **Permissions**: Full access to bookings, traveler manifests, supplier contact details, and itinerary schedules.

### 1.5 Agency Accountant (`accountant`)
- **Profile**: Internal bookkeeper or external accounting consultant.
- **Responsibilities**: Track advance payments, reconcile customer receipts, issue GST tax invoices, record supplier expense payments, and track outstanding receivables.
- **Permissions**: Access to finance, payments, invoices, expenses, and financial reconciliation reports.

---

## 2. Platform Roles

### 2.1 Platform Super Admin (`super_admin`)
- **Profile**: Travetic engineering and operations team.
- **Responsibilities**: Monitor multi-tenant platform health, review AI token usage and rate limits, support agencies experiencing technical issues, manage subscription tiers, and audit platform security logs.
- **Data Access**: Strictly audited cross-tenant administrative mode without unauthorized visibility into private traveler PII.
