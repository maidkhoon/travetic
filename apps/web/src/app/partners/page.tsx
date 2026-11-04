'use client';

import Link from 'next/link';
import {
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
  Mountain,
} from 'lucide-react';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <CustomerNavbar badgeText="Partner Network" />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] sm:text-xs font-bold mb-4 sm:mb-6">
            <Sparkles className="w-3.5 h-3.5" /> First 20 Himachal Agencies Get 10 Free Qualified Leads
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-4 sm:mb-6">
            Get High-Intent Traveller Leads for Your <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">Himachal Travel Business</span>
          </h1>

          <p className="max-w-3xl mx-auto text-xs sm:text-base text-slate-300 font-normal leading-relaxed mb-8">
            Stop burning money on junk Facebook leads or wasting hours typing manual WhatsApp quotes. Travetic connects verified local operators directly with travellers actively planning trips to Manali, Shimla, Karsog, and Spiti.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/25 text-xs sm:text-sm flex items-center justify-center gap-2 transition active:scale-95"
            >
              <span>Register Your Agency Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm transition"
            >
              Explore Agency OS Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Why Partner With Travetic? */}
      <section className="py-12 sm:py-20 bg-slate-900/40 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1 sm:mb-2">
              The Travetic Partner Edge
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              We Solve Your Biggest Business Bottlenecks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Edge 1 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Zero Junk Leads</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Travellers must complete an interactive itinerary wizard with genuine travel dates, passenger count, and realistic budgets before an enquiry is dispatched to you.
              </p>
            </div>

            {/* Edge 2 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">60-Second Mountain Costing</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Calculate toll taxes, Himachal Green Tax, mountain driver night halts, and hotel margins with 100% decimal precision. Zero spreadsheet calculation errors.
              </p>
            </div>

            {/* Edge 3 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-400 border border-teal-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Advance & Payout Control</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Never lose track of customer advance receipts, pending balances before departure, or hotel and taxi payouts. Keep 100% financial clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principle Callout */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-emerald-950/40 to-slate-950 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" /> The Travetic Guarantee
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-tight">
            &ldquo;We Prove Value First with Real Customers Before Any Subscription&rdquo;
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Register your agency for free. Receive your first 10 qualified customer enquiries without upfront credit card requirements. Upgrade to recurring partner plans only when you experience consistent booking conversions.
          </p>
          <div className="pt-2">
            <Link
              href="/register"
              className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 inline-flex items-center gap-2 transition active:scale-95"
            >
              <span>Claim Your 10 Free Leads</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CustomerFooter />
    </div>
  );
}
