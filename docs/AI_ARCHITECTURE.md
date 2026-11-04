# Travetic AI Architecture & Himachal Knowledge Base

## 1. Hybrid AI Framework Overview

Travetic uses a hybrid AI architecture that combines deterministic business logic with generative LLM reasoning and Retrieval-Augmented Generation (RAG).

```text
                  Travel Enquiry & Parameters
                             |
                             v
               Deterministic Validation (Zod)
                             |
                             v
           +-----------------+-----------------+
           |                                   |
           v                                   v
   Curated Himachal KB             Agency Supplier Rates
(Routes, Altitude, Timing)         (Hotels, Cabs, Guides)
           |                                   |
           +-----------------+-----------------+
                             |
                             v
                  Context-Augmented Prompt
                             |
                             v
                    AI Provider Adapter
            (Gemini 2.0 / OpenAI / Fallback)
                             |
                             v
                 Structured JSON Validator
                             |
                             v
                Draft Itinerary & Costing
                             |
                             v
            Agency Operator Review & Approval
```

---

## 2. LLM Provider Abstraction

```typescript
export interface AIProvider {
  name: string;
  generateText(prompt: string, options?: AIOptions): Promise<string>;
  generateStructured<T>(prompt: string, schema: z.ZodSchema<T>, options?: AIOptions): Promise<T>;
}
```

Implementations:
- `GoogleGeminiProvider`: Primary provider leveraging Gemini with JSON Schema output mode.
- `OpenAIProvider`: Alternative provider with Function Calling / Structured Outputs.
- `MockAIProvider`: Zero-cost offline deterministic provider for development and testing.

---

## 3. Himachal Pradesh Curated Knowledge Base

High mountain travel in Himachal requires local domain intelligence to prevent unrealistic itineraries:
1. **Realistic Drive Times**:
   - Mountain travel averages 20-30 km/h on winding ghat roads (e.g., Chandigarh to Manali: 8-9 hours via Kiratpur-Nerchowk 4-lane; Shimla to Karsog: 4 hours).
2. **Altitude Acclimatization**:
   - Gradual ascent rules when visiting high passes (Rohtang 13,058 ft, Kunzum 14,931 ft, Spiti Valley 12,000+ ft).
3. **Seasonal Road Conditions**:
   - Winter snow closures (Atal Tunnel vs Rohtang Pass).
   - Monsoon precautions (July - August landslide alerts).
   - Peak seasons (May - June summer rush; Dec - Jan snow seekers).

---

## 4. Safety & Human-in-the-Loop Safeguards
- **Zero Hallucination Pricing**: AI produces estimated baseline ranges, but final quotations must be linked to verified agency supplier rates or explicit agency approval.
- **Explicit Confirmation**: Bookings and financial disbursements cannot be triggered autonomously by the AI assistant.
