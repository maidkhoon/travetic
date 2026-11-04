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

export default function MarketingHomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Navigation Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                TRAVETIC
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                v1.0 OS
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/explore" className="hover:text-emerald-400 transition-colors">
              Explore Marketplace
            </Link>
            <Link href="/plan" className="hover:text-emerald-400 transition-colors">
              Plan Trip (AI)
            </Link>
            <Link href="/agencies" className="hover:text-emerald-400 transition-colors">
              Verified Agencies
            </Link>
            <Link href="/partners" className="text-sky-400 hover:text-sky-300 transition-colors">
              For Agencies
            </Link>
            <Link href="/pricing" className="hover:text-emerald-400 transition-colors">
              Pricing (₹)
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-lg hover:bg-slate-900 transition"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/25 transition transform active:scale-95 flex items-center gap-1.5"
            >
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-28 lg:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.25),rgba(255,255,255,0))]" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold mb-8 animate-pulse">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Built for Himachal Pradesh & Indian Independent Travel Agencies
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight sm:leading-none mb-6">
            The AI-Powered Operating System for <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">Travel Businesses</span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-300 font-normal leading-relaxed mb-10">
            Stop juggling spreadsheets, messy WhatsApp threads, and manual paper quoting. Travetic unites customer CRM, instant AI itineraries, decimal-safe costing, and advance payment tracking in one unified dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 text-base flex items-center justify-center gap-2 transition active:scale-95"
            >
              Start Free Agency Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 text-base flex items-center justify-center gap-2 transition"
            >
              Explore Agency OS Live <Compass className="w-5 h-5 text-emerald-400" />
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-left">
            <div className="border-r border-slate-800 pr-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">&lt; 30 Sec</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">AI Itinerary Generation</div>
            </div>
            <div className="border-r border-slate-800 pr-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-400">100% Safe</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Decimal-Safe Costing & GST</div>
            </div>
            <div className="border-r border-slate-800 pr-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-teal-400">Zero Leakage</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">PostgreSQL Tenant RLS</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">₹999 / mo</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">Affordable SaaS for Agencies</div>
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

      {/* Call to Action Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <Mountain className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white">TRAVETIC</span>
            <span className="text-xs text-slate-500">travetic.com © 2026. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-400">
            <Link href="/login" className="hover:text-white">Agency Login</Link>
            <Link href="/register" className="hover:text-white">Register Agency</Link>
            <Link href="/dashboard" className="hover:text-white">Live Workspace</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
