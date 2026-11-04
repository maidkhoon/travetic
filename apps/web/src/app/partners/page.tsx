'use client';

import Link from 'next/link';
import {
  Mountain,
  Users,
  Target,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Calculator,
  CreditCard,
  PhoneCall,
  DollarSign,
} from 'lucide-react';

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black text-white">TRAVETIC</span>
              <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Partner Network
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-slate-300 hover:text-white">
              Agency Sign In
            </Link>
            <Link
              href="/register"
              className="text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition flex items-center gap-1.5"
            >
              <span>Join as Partner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-6">
            <Sparkles className="w-4 h-4" /> First 20 Himachal Agencies Get 10 Free Qualified Leads
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Get High-Intent Traveller Leads for Your <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">Himachal Travel Business</span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-10">
            Stop burning money on junk Facebook leads or wasting hours typing manual WhatsApp quotes. Travetic connects verified local operators directly with travellers actively planning trips to Manali, Shimla, Karsog, and Spiti.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/25 text-sm flex items-center justify-center gap-2 transition active:scale-95"
            >
              <span>Register Your Agency Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm transition"
            >
              Explore Agency OS Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Why Partner With Travetic? */}
      <section className="py-20 bg-slate-900/40 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">The Travetic Partner Edge</h2>
            <p className="text-3xl font-extrabold text-white">We Solve Your Biggest Business Bottlenecks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">1. Verified Qualified Enquiries</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Zero cold calls or fake numbers. Receive matched leads with confirmed dates, traveller count, vehicle choice, and verified budget expectations.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">2. 2-Minute Quotation Builder</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Use our decimal-safe costing calculator to price cabs, hotels, and 5% GST accurately. Generate shareable customer links and branded PDFs in seconds.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">3. Advance & Balance Tracking</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Never lose track of customer advance receipts, pending balances before departure, or hotel and taxi payouts. Keep 100% financial clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principle Callout */}
      <section className="py-16 bg-gradient-to-r from-emerald-950/40 to-slate-950 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" /> The Travetic Guarantee
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            "We Prove Value First with Real Customers Before Any Subscription"
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Register your agency for free. Receive your first 10 qualified customer enquiries without upfront credit card requirements. Upgrade to recurring partner plans only when you experience consistent booking conversions.
          </p>
          <div className="pt-2">
            <Link
              href="/register"
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 inline-flex items-center gap-2"
            >
              <span>Claim Your 10 Free Leads</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        Travetic Partner Network • Himachal Pradesh B2B2C Travel Operating System • travetic.com © 2026
      </footer>
    </div>
  );
}
