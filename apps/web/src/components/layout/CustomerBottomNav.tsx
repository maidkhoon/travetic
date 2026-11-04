'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Compass,
  Sparkles,
  Layers,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';

export function CustomerBottomNav() {
  const pathname = usePathname();

  // If user is inside agency operational pages (e.g., /dashboard, /crm, /costing, etc.), do not show B2C bottom nav
  const agencyAppRoutes = [
    '/dashboard',
    '/crm',
    '/costing',
    '/itineraries',
    '/quotations',
    '/bookings',
    '/finance',
    '/suppliers',
    '/packages',
    '/analytics',
    '/settings',
    '/admin',
  ];

  if (agencyAppRoutes.some((route) => pathname.startsWith(route))) {
    return null;
  }

  const items = [
    {
      href: '/explore',
      label: 'Explore',
      icon: Compass,
    },
    {
      href: '/agencies',
      label: 'Agencies',
      icon: ShieldCheck,
    },
    {
      href: '/plan',
      label: 'AI Plan',
      icon: Sparkles,
      isCenter: true,
    },
    {
      href: '/my-trip',
      label: 'My Quotes',
      icon: Layers,
      badge: '3',
    },
    {
      href: '/partners',
      label: 'Partners',
      icon: Briefcase,
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 px-3 py-2 shadow-2xl safe-area-bottom"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center -mt-6 group focus:outline-none"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform active:scale-90 ${
                    isActive
                      ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-emerald-500/40 ring-4 ring-slate-950'
                      : 'bg-gradient-to-tr from-emerald-600 to-sky-500 text-white shadow-emerald-500/30 ring-4 ring-slate-950 group-hover:scale-105'
                  }`}
                >
                  <Icon className="w-6 h-6 animate-pulse" />
                </div>
                <span
                  className={`text-[10px] font-bold mt-1 tracking-tight ${
                    isActive ? 'text-emerald-400' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all relative ${
                isActive ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-emerald-400' : ''}`} />
                {item.badge && (
                  <span className="absolute -top-1.5 -right-2 bg-emerald-500 text-white text-[9px] font-black rounded-full px-1 py-0.2 shadow-sm animate-bounce">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">
                {item.label}
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-0.5" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
