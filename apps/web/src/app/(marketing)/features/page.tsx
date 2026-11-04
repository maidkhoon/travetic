import Link from 'next/link';
import { Mountain, Sparkles, Calculator, Users, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black text-white">TRAVETIC</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-slate-300 hover:text-white">Sign In</Link>
            <Link href="/register" className="text-sm font-bold bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl">Get Started</Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-white">Features Built for Travel Operators</h1>
          <p className="mt-4 text-base text-slate-400">
            Engineered to replace fragmented spreadsheets, manual paperwork, and chat communication with an intelligent workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Hybrid AI Itinerary Generation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Produces realistic day-wise Himachal travel itineraries taking into account road conditions, transit times, altitude rules, and agency supplier contracts.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center mb-4">
              <Calculator className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Decimal-Safe Costing & GST Engine</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Arbitrary-precision arithmetic eliminates floating-point rounding errors across line items, markups, discounts, and 5% Indian tour operator GST.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Integrated CRM & Enquiry Funnel</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Capture leads from web, WhatsApp, and walk-ins. Manage stages seamlessly with follow-up task notifications.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Payment Receipts & Supplier Dues</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Track customer advance deposits, remaining dues, and taxi/hotel disbursements with automated balance recalculation.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-xl shadow-emerald-500/25 transition active:scale-95"
          >
            Start Your Free Trial Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
