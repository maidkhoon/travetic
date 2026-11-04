import Link from 'next/link';
import { Sparkles, Calculator, Users, CreditCard, ArrowRight } from 'lucide-react';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <CustomerNavbar badgeText="Platform Features" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 flex-1">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Features Built for Travel Operators
          </h1>
          <p className="mt-3 text-xs sm:text-base text-slate-400">
            Engineered to replace fragmented spreadsheets, manual paperwork, and chat communication with an intelligent workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Hybrid AI Itinerary Generation</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Produces realistic day-wise Himachal travel itineraries taking into account road conditions, transit times, altitude rules, and agency supplier contracts.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center mb-4">
              <Calculator className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Decimal-Safe Costing & GST Engine</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Arbitrary-precision arithmetic eliminates floating-point rounding errors across line items, markups, discounts, and 5% Indian tour operator GST.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Integrated CRM & Enquiry Funnel</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Capture leads from web, WhatsApp, and walk-ins. Manage stages seamlessly with follow-up task notifications.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Payment Receipts & Supplier Dues</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Track customer advance deposits, remaining dues, and taxi/hotel disbursements with automated balance recalculation.
            </p>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 transition active:scale-95"
          >
            Start Your Free Trial Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <CustomerFooter />
    </div>
  );
}
