import Link from 'next/link';
import {
  Compass,
  Sparkles,
  Calculator,
  Users,
  ShieldCheck,
  TrendingUp,
  MapPin,
  ArrowRight,
  CheckCircle2,
  FileText,
  DollarSign,
  Mountain,
  Calendar,
  Layers,
  PhoneCall,
} from 'lucide-react';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

export default function MarketingHomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Reusable Mobile-Optimized Customer Navbar */}
      <CustomerNavbar badgeText="Two-Sided Platform" />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.25),rgba(255,255,255,0))]" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-semibold mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Built for Himachal Pradesh & Indian Independent Travel Businesses
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight mb-5">
            The AI-Powered Marketplace & OS for <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">Travel Ecosystems</span>
          </h1>

          <p className="max-w-3xl mx-auto text-sm sm:text-lg text-slate-300 font-normal leading-relaxed mb-8">
            Connect directly with verified local Himachal agencies, or run your entire travel business with AI itineraries, decimal-safe costing, and high-intent customer leads.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/plan"
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 text-sm flex items-center justify-center gap-2 transition active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Plan Trip (Get 3 Quotes)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/explore"
              className="w-full sm:w-auto px-7 py-3.5 sm:py-4 rounded-xl font-bold bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm flex items-center justify-center gap-2 transition"
            >
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Explore Marketplace</span>
            </Link>
            <Link
              href="/partners"
              className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-xl font-bold bg-sky-950/40 hover:bg-sky-900/40 border border-sky-500/30 text-sky-400 text-sm flex items-center justify-center gap-2 transition"
            >
              <span>For Travel Agencies</span>
            </Link>
          </div>

          {/* Quick Metrics Bar - Responsive Grid */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
            <div className="border-r border-slate-800 pr-2 sm:pr-4">
              <div className="text-xl sm:text-3xl font-extrabold text-emerald-400">&lt; 30 Sec</div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">AI Itinerary & 3-Quote Match</div>
            </div>
            <div className="sm:border-r border-slate-800 pr-2 sm:pr-4">
              <div className="text-xl sm:text-3xl font-extrabold text-sky-400">100% Verified</div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">Local Himachal Operators</div>
            </div>
            <div className="border-r border-slate-800 pr-2 sm:pr-4 pt-2 sm:pt-0 border-t sm:border-t-0">
              <div className="text-xl sm:text-3xl font-extrabold text-teal-400">0% Commission</div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">Direct WhatsApp Transparency</div>
            </div>
            <div className="pt-2 sm:pt-0 border-t sm:border-t-0">
              <div className="text-xl sm:text-3xl font-extrabold text-amber-400">₹0 Joining</div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">Free Agency Onboarding</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="py-20 bg-slate-900/40 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Comprehensive Modules</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Everything an agency needs from lead to payout</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Hybrid AI Travel Planner</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Generates day-wise Himachal itineraries tailored to mountain transit speeds, altitude, and seasonal road advisories. Easily edit every day before sharing.
              </p>
              <ul className="text-xs text-slate-400 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Mountain transit duration accuracy</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Editable version snapshots</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center mb-6">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Decimal-Safe Costing Engine</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Calculate total base costs across hotels, taxis, activities, and guides. Automatically apply target markup percentages, discounts, and 5% tour operator GST.
              </p>
              <ul className="text-xs text-slate-400 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Arbitrary-precision decimal arithmetic</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Net profit and margin percentage</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Lead Pipeline & Follow-up Reminders</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Track every enquiry across New, Contacted, Qualified, Quoted, Won, and Lost stages. Assign follow-up reminders to ensure high conversion rates.
              </p>
              <ul className="text-xs text-slate-400 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> Visual Kanban & list pipelines</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> Automated task alerts</li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Advance & Balance Payment Tracker</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Never lose track of advance payments. Instantly see outstanding balance dues, log UPI/bank reference numbers, and generate client invoices.
              </p>
              <ul className="text-xs text-slate-400 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Customer advance & balance due</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Supplier payouts & profit margins</li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Quotation & Proposal Links</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Generate clean, professional proposals with detailed day-wise schedules, hotel categories, inclusions, exclusions, and terms. Share via instant web link or PDF.
              </p>
              <ul className="text-xs text-slate-400 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Shareable customer proposal link</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-purple-400" /> Historical quotation snapshots</li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Strict Tenant Isolation</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Your customer data, supplier rates, and profitability margins are strictly isolated with PostgreSQL Row Level Security. Cross-tenant access is impossible.
              </p>
              <ul className="text-xs text-slate-400 space-y-2">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> Database-level RLS policies</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> RBAC roles: Owner, Admin, Sales</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Himachal Circuits Section */}
      <section id="himachal" className="py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Regional Intelligence</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Pre-Loaded with Himachal Pradesh Circuits</h3>
            <p className="text-slate-400 mt-3 text-base">
              Unlike generic international tools, Travetic understands mountain transit realities, Rohtang/Atal tunnel road regulations, high-altitude acclimatization, and offbeat valley gems.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Manali & Solang', tag: 'Kullu District', days: '4 Days', highlight: 'Atal Tunnel & Sissu' },
              { name: 'Shimla & Kufri', tag: 'Shimla District', days: '3 Days', highlight: 'Ridge & Heritage' },
              { name: 'Dharamshala', tag: 'Kangra District', days: '3 Days', highlight: 'McLeod Ganj & Triund' },
              { name: 'Karsog Valley', tag: 'Mandi District', days: '3 Days', highlight: 'Mamleshwar Temple' },
              { name: 'Spiti Valley', tag: 'High Altitude', days: '7 Days', highlight: 'Kaza & Chandratal' },
              { name: 'Jibhi & Tirthan', tag: 'Eco Tourism', days: '3 Days', highlight: 'Jalori Pass & Angling' },
            ].map((circuit) => (
              <div key={circuit.name} className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition">
                <div className="text-xs font-semibold text-emerald-400 mb-1">{circuit.tag}</div>
                <div className="font-bold text-white text-base">{circuit.name}</div>
                <div className="text-xs text-slate-400 mt-2 flex items-center justify-between">
                  <span>{circuit.days}</span>
                  <span className="text-[10px] text-slate-500">{circuit.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Transparent Subscription</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Simple pricing in Indian Rupees (INR)</p>
            <p className="text-slate-400 text-sm mt-3">Start with a 14-day free trial. No credit card required upfront.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Starter</h3>
                <p className="text-slate-400 text-xs mt-1">For boutique operators & local guides</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">₹999</span>
                  <span className="text-slate-400 text-sm">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 2 Team Members</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100 AI Itinerary Generations</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> CRM & Lead Tracker</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Decimal-Safe Costing Calculator</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> PDF Quotation Export</li>
                </ul>
              </div>
              <Link
                href="/register?plan=starter"
                className="mt-8 w-full py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white text-center text-sm transition"
              >
                Choose Starter
              </Link>
            </div>

            {/* Growth Plan */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500 relative flex flex-col justify-between shadow-xl shadow-emerald-500/10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                Most Popular for Agencies
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Growth</h3>
                <p className="text-slate-400 text-xs mt-1">For growing independent agencies & DMCs</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">₹2,499</span>
                  <span className="text-slate-400 text-sm">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 5 Team Members</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 300 AI Itinerary Generations</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Custom Agency Branding on PDFs</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Supplier Database & Rate Cards</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Advance & Balance Payment Tracking</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Automated Follow-Up Tasks</li>
                </ul>
              </div>
              <Link
                href="/register?plan=growth"
                className="mt-8 w-full py-3 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white text-center text-sm shadow-lg shadow-emerald-500/20 transition"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Professional Plan */}
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Professional</h3>
                <p className="text-slate-400 text-xs mt-1">For multi-branch & large fleet operators</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">₹4,999</span>
                  <span className="text-slate-400 text-sm">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 15 Team Members</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1,000 AI Generations</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Advanced Profitability Analytics</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Priority Support & Dedicated Onboarding</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Super Admin Audit Logs</li>
                </ul>
              </div>
              <Link
                href="/register?plan=professional"
                className="mt-8 w-full py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white text-center text-sm transition"
              >
                Choose Professional
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Customer Footer with Safe-Area & Mobile Bottom Nav spacing */}
      <CustomerFooter />
    </div>
  );
}
