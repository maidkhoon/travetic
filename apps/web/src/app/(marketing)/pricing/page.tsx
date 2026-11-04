import Link from 'next/link';
import { Mountain, CheckCircle2, ArrowRight } from 'lucide-react';

export default function PricingPage() {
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
          <h1 className="text-4xl sm:text-5xl font-black text-white">Transparent, Agency-Friendly Pricing</h1>
          <p className="mt-4 text-base text-slate-400">
            No hidden setup fees. Pay in Indian Rupees (INR) with monthly or annual billing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Starter */}
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Starter</h3>
              <p className="text-xs text-slate-400 mt-1">For independent planners & local guides</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">₹999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="mt-8 space-y-3 text-sm text-slate-300">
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
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500 relative flex flex-col justify-between shadow-xl shadow-emerald-500/10">
            <div>
              <h3 className="text-xl font-bold text-white">Growth</h3>
              <p className="text-xs text-slate-400 mt-1">For established agencies & tour operators</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">₹2,499</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="mt-8 space-y-3 text-sm text-slate-300">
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
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Professional</h3>
              <p className="text-xs text-slate-400 mt-1">For multi-branch agencies & large fleet operators</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">₹4,999</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="mt-8 space-y-3 text-sm text-slate-300">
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
    </div>
  );
}
