'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import {
  Truck,
  Plus,
  Search,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Star,
  Hotel,
  Car,
  Compass,
} from 'lucide-react';
import { SUPPLIER_CATEGORIES, formatINR } from '@travetic/shared';

const initialSuppliers = [
  {
    id: 'sup-1',
    name: 'Apple Country Resort & Spa',
    category: 'hotel',
    location: 'Log Huts Area, Old Manali',
    contact: 'Virender Sood',
    phone: '+91 98160 11223',
    email: 'reservations@applecountryresort.com',
    negotiatedRate: '₹4,500 / night (Deluxe MAP)',
    isVerified: true,
    rating: 4.8,
  },
  {
    id: 'sup-2',
    name: 'Suresh Taxi Operators Union',
    category: 'taxi_operator',
    location: 'Mall Road Stand, Manali',
    contact: 'Suresh Kumar',
    phone: '+91 98162 44556',
    email: 'sureshtaximanali@gmail.com',
    negotiatedRate: '₹3,500 / day (Innova Crysta local + Solang)',
    isVerified: true,
    rating: 4.9,
  },
  {
    id: 'sup-3',
    name: 'Tenzin Homestay & High Pass 4x4',
    category: 'homestay',
    location: 'Kaza Main Market, Spiti Valley',
    contact: 'Tenzin Norbu',
    phone: '+91 94188 77665',
    email: 'tenzin.spiti@gmail.com',
    negotiatedRate: '₹2,200 / night (Including traditional meals)',
    isVerified: true,
    rating: 5.0,
  },
  {
    id: 'sup-4',
    name: 'Karsog Valley Apple Orchard Retreat',
    category: 'homestay',
    location: 'Churag, Karsog Valley',
    contact: 'Ramesh Sen',
    phone: '+91 98165 33221',
    email: 'karsogorchard@rediffmail.com',
    negotiatedRate: '₹2,800 / night (Family suite)',
    isVerified: true,
    rating: 4.7,
  },
  {
    id: 'sup-5',
    name: 'Solang Adventure & Paragliding Club',
    category: 'activity_provider',
    location: 'Solang Valley, Manali',
    contact: 'Jeet Negi',
    phone: '+91 98050 88990',
    email: 'solangparagliding@gmail.com',
    negotiatedRate: '₹2,500 / high tandem flight',
    isVerified: true,
    rating: 4.8,
  },
];

export default function SuppliersPage() {
  const [suppliers] = useState(initialSuppliers);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = suppliers.filter((s) => {
    const matchesCat = selectedCategory === 'all' || s.category === selectedCategory;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contact.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Suppliers & Vendor Network</h1>
          <p className="text-xs text-slate-400 mt-1">
            Centrally manage negotiated contracts with Himachal hotels, homestays, taxi unions, and guides.
          </p>
        </div>

        <button
          onClick={() => alert('New Supplier Onboarding Form')}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Supplier</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vendor name, contact person, valley..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === 'all'
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            All Vendors
          </button>
          {SUPPLIER_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.value
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Supplier Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((sup) => (
          <div
            key={sup.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">
                  {sup.category.replace('_', ' ')}
                </span>
                {sup.isVerified && (
                  <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Partner
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-white mb-1">{sup.name}</h3>
              <div className="text-xs text-slate-400 flex items-center gap-1 mb-3">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>{sup.location}</span>
              </div>

              {/* Negotiated Rate Card Box */}
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 mb-3">
                <div className="text-[10px] uppercase font-bold text-slate-500">Negotiated Agency Price</div>
                <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">{sup.negotiatedRate}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Contact:</span>
                <span className="text-white font-medium">{sup.contact}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-slate-500" />
                <span className="text-slate-300">{sup.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
