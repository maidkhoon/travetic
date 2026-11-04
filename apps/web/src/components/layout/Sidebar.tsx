'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Compass,
  Users,
  UserCheck,
  Sparkles,
  Package,
  Calculator,
  FileCheck2,
  CalendarCheck,
  CreditCard,
  Truck,
  BarChart3,
  Settings,
  ShieldAlert,
  Mountain,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Marketplace Leads', href: '/crm', icon: Compass, badge: '3 New', highlight: true },
  { label: 'CRM & Pipeline', href: '/crm', icon: Users },
  { label: 'Customers', href: '/customers', icon: UserCheck },
  { label: 'AI Travel Planner', href: '/itineraries', icon: Sparkles },
  { label: 'Tour Packages', href: '/packages', icon: Package },
  { label: 'Costing Engine', href: '/costing', icon: Calculator },
  { label: 'Quotations', href: '/quotations', icon: FileCheck2 },
  { label: 'Bookings', href: '/bookings', icon: CalendarCheck },
  { label: 'Finance & Payments', href: '/finance', icon: CreditCard },
  { label: 'Suppliers Hub', href: '/suppliers', icon: Truck },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
      {/* Brand & Agency Selector */}
      <div className="p-4 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Mountain className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-lg tracking-tight text-white">TRAVETIC</span>
        </Link>

        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Active Agency</div>
          <div className="text-xs font-bold text-emerald-400 truncate">Himalayan Crest Adventures</div>
          <div className="text-[11px] text-slate-400">Manali, Himachal Pradesh</div>
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition',
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-bold'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white',
                item.highlight && !isActive && 'text-sky-300 hover:text-sky-200'
              )}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={cn(
                    'w-4 h-4',
                    isActive ? 'text-emerald-400' : item.highlight ? 'text-sky-400' : 'text-slate-400'
                  )}
                />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Bottom controls */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        <Link
          href="/settings"
          className={cn(
            'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition',
            pathname === '/settings'
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
          )}
        >
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Agency Settings</span>
        </Link>
        <Link
          href="/admin"
          className={cn(
            'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition',
            pathname === '/admin'
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
          )}
        >
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span className="text-amber-400">Super Admin</span>
        </Link>
      </div>
    </aside>
  );
}
