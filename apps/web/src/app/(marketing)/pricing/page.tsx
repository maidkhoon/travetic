import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <CustomerNavbar badgeText="Agency Pricing" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 flex-1">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Transparent, Agency-Friendly Pricing
          </h1>
          <p className="mt-3 text-xs sm:text-base text-slate-400">
            No hidden setup fees. Pay in Indian Rupees (INR) with monthly or annual billing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Starter */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Starter</h3>
              <p className="text-xs text-slate-400 mt-1">For independent planners & local guides</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">₹999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="mt-8 space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 2 Team Members</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100 AI Generations / mo</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Decimal-Safe Costing Engine</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Professional PDF Quotes</li>
              </ul>
            </div>
            <Link href="/register?plan=starter" className="mt-8 w-full py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white text-center text-sm transition">
              Choose Starter
            </Link>
          </div>

          {/* Growth */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500 relative flex flex-col justify-between shadow-xl shadow-emerald-500/10">
            <div>
              <h3 className="text-xl font-bold text-white">Growth</h3>
              <p className="text-xs text-slate-400 mt-1">For established agencies & tour operators</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">₹2,499</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="mt-8 space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 5 Team Members</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 300 AI Generations / mo</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Custom Agency Branding on PDFs</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Supplier Hub & Advance Payment Tracking</li>
              </ul>
            </div>
            <Link href="/register?plan=growth" className="mt-8 w-full py-3 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white text-center text-sm shadow-lg shadow-emerald-500/20 transition">
              Start 14-Day Free Trial
            </Link>
          </div>

          {/* Professional */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Professional</h3>
              <p className="text-xs text-slate-400 mt-1">For multi-branch agencies & large fleet operators</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">₹4,999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="mt-8 space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 15 Team Members</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1,000 AI Generations / mo</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Advanced Profitability Reports</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Priority 24/7 Dedicated Support</li>
              </ul>
            </div>
            <Link href="/register?plan=professional" className="mt-8 w-full py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white text-center text-sm transition">
              Choose Professional
            </Link>
          </div>
        </div>
      </main>

      <CustomerFooter />
    </div>
  );
}
