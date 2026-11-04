import Link from 'next/link';
import { Mountain, ShieldCheck, Sparkles, MapPin, MessageCircle, Phone } from 'lucide-react';

export function CustomerFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/90 text-slate-400 text-xs pb-24 sm:pb-12 pt-12 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center">
                <Mountain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">TRAVETIC</span>
            </Link>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              India&apos;s first AI-powered two-sided travel marketplace connecting travellers with verified local Himachal Pradesh tour operators, taxi vendors, and homestays.
            </p>
            <div className="flex items-center gap-3 text-slate-300 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Background-Verified Local Partners</span>
            </div>
            <div className="pt-1">
              <a
                href="https://wa.me/919876543210?text=Hi%20Travetic%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 font-semibold text-[11px] hover:bg-emerald-900/40 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Traveller Helpline (WhatsApp)</span>
              </a>
            </div>
          </div>

          {/* Popular Circuits */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Himachal Circuits</h4>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li>
                <Link href="/explore?dest=Manali" className="hover:text-emerald-400 transition">
                  Manali & Solang Snow Valley
                </Link>
              </li>
              <li>
                <Link href="/explore?dest=Spiti" className="hover:text-emerald-400 transition">
                  Spiti High-Altitude Circuit
                </Link>
              </li>
              <li>
                <Link href="/explore?dest=Karsog" className="hover:text-emerald-400 transition">
                  Karsog Valley Apple Trail
                </Link>
              </li>
              <li>
                <Link href="/explore?dest=Shimla" className="hover:text-emerald-400 transition">
                  Shimla Heritage & Kufri
                </Link>
              </li>
              <li>
                <Link href="/explore?dest=Dharamshala" className="hover:text-emerald-400 transition">
                  Dharamshala & McLeod Ganj
                </Link>
              </li>
              <li>
                <Link href="/explore?dest=Jibhi" className="hover:text-emerald-400 transition">
                  Jibhi & Tirthan Valley
                </Link>
              </li>
            </ul>
          </div>

          {/* For Travellers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Traveller Tools</h4>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li>
                <Link href="/plan" className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>AI Trip Planner</span>
                </Link>
              </li>
              <li>
                <Link href="/my-trip" className="hover:text-emerald-400 transition">
                  Compare 3 Quotes
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-emerald-400 transition">
                  Browse Verified Packages
                </Link>
              </li>
              <li>
                <Link href="/agencies" className="hover:text-emerald-400 transition">
                  Verified Local Agencies
                </Link>
              </li>
            </ul>
          </div>

          {/* For Travel Agencies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">For Travel Businesses</h4>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li>
                <Link href="/partners" className="text-sky-400 hover:text-sky-300 font-semibold transition">
                  Get Qualified Leads
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-emerald-400 transition">
                  Agency Registration
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-emerald-400 transition">
                  Agency CRM Login
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-emerald-400 transition">
                  SaaS Plans & Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} Travetic.com. All-in-one travel operating system and marketplace.
          </div>
          <div className="flex items-center justify-center gap-4">
            <Link href="/pricing" className="hover:text-slate-300">Terms of Service</Link>
            <span>•</span>
            <Link href="/pricing" className="hover:text-slate-300">Agency Lead Policy</Link>
            <span>•</span>
            <Link href="/agencies" className="hover:text-slate-300">Partner Code of Conduct</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
