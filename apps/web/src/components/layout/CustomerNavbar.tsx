'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Mountain,
  Compass,
  Sparkles,
  ShieldCheck,
  Briefcase,
  Layers,
  Menu,
  X,
  ArrowRight,
  PhoneCall,
  MessageCircle,
  LogIn,
  CheckCircle2,
} from 'lucide-react';

interface CustomerNavbarProps {
  badgeText?: string;
}

export function CustomerNavbar({ badgeText = 'Himachal Marketplace' }: CustomerNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/explore', label: 'Explore Packages', icon: Compass },
    { href: '/plan', label: 'Plan Trip (AI)', icon: Sparkles, highlight: true },
    { href: '/my-trip', label: 'Compare Quotes', icon: Layers, badge: '3 Bids' },
    { href: '/agencies', label: 'Verified Agencies', icon: ShieldCheck },
    { href: '/partners', label: 'For Agencies', icon: Briefcase, partner: true },
  ];

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Mountain className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                TRAVETIC
              </span>
              <span className="hidden xs:inline-block text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {badgeText}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 hidden sm:block -mt-1 font-medium">
              Discover • Compare • Travel
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 transition-colors py-1 ${
                  isActive
                    ? 'text-emerald-400 font-bold'
                    : link.partner
                    ? 'text-sky-400 hover:text-sky-300'
                    : 'hover:text-emerald-400'
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-emerald-400 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Call or Plan for Mobile Header */}
          <Link
            href="/plan"
            className="sm:hidden px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-500/20 flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plan Trip</span>
          </Link>

          {/* Desktop Auth Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <Link
              href="/login"
              className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-slate-900 transition"
            >
              Agency Login
            </Link>
            <Link
              href="/plan"
              className="text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl shadow-lg shadow-emerald-500/25 transition transform active:scale-95 flex items-center gap-1.5"
            >
              <span>Get 3 Free Quotes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 focus:outline-none border border-slate-800 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-emerald-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 border-b border-slate-800 px-4 pt-3 pb-6 space-y-4 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-950/70 to-slate-900 border border-emerald-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <div className="text-xs">
                <span className="font-bold text-white block">Himachal Two-Sided Marketplace</span>
                <span className="text-[11px] text-slate-400">Compare 3 verified agency quotes free</span>
              </div>
            </div>
            <Link
              href="/plan"
              className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500 text-white shadow"
            >
              Start
            </Link>
          </div>

          <nav className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/20'
                      : link.partner
                      ? 'text-sky-400 hover:bg-slate-900'
                      : 'text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        isActive
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Direct Support WhatsApp Button */}
          <div className="pt-2 border-t border-slate-800/80">
            <a
              href="https://wa.me/919876543210?text=Hi%20Travetic,%20I%20am%20planning%20a%20Himachal%20trip%20and%20need%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-900/40 transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Himachal Helpdesk</span>
            </a>
          </div>

          {/* Mobile Agency Auth Row */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              href="/login"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:text-white"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Agency Login</span>
            </Link>
            <Link
              href="/partners"
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold hover:bg-sky-500/20"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
