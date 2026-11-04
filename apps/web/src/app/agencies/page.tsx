'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Mountain,
  ShieldCheck,
  Star,
  MapPin,
  Car,
  Users,
  Search,
  CheckCircle2,
  ArrowRight,
  Phone,
} from 'lucide-react';

const verifiedAgencies = [
  {
    id: 'ag-1',
    name: 'Himalayan Crest Adventures',
    city: 'Manali, Himachal Pradesh',
    circuits: ['Manali & Solang Valley', 'Atal Tunnel & Sissu', 'Rohtang Snow Point'],
    rating: 4.9,
    tripsCompleted: 340,
    establishedYear: 2018,
    fleetCount: '12 Innova & Sedan Cabs',
    bio: 'Dedicated local operations team with verified mountain drivers. Specialists in honeymoon circuits and high-pass excursions.',
  },
  {
    id: 'ag-2',
    name: 'Spiti Nomads Expedition',
    city: 'Kaza, Lahaul & Spiti',
    circuits: ['Spiti Complete Circuit', 'Chandratal Lake', 'Pin Valley & Tabo'],
    rating: 5.0,
    tripsCompleted: 180,
    establishedYear: 2016,
    fleetCount: '8 4x4 Thar & Scorpio',
    bio: 'High-altitude cold desert experts based permanently in Kaza. Authentic local homestays and extreme mountain transit safety.',
  },
  {
    id: 'ag-3',
    name: 'Karsog Valley Apple Trails',
    city: 'Karsog, Mandi District',
    circuits: ['Karsog Valley', 'Mamleshwar & Kamaksha', 'Shikari Devi'],
    rating: 4.8,
    tripsCompleted: 120,
    establishedYear: 2020,
    fleetCount: '5 Sedans & Homestay Network',
    bio: 'Pioneers of offbeat rural Himachali tourism in Mandi. Promoting organic apple orchard retreats and ancient pagoda architecture.',
  },
  {
    id: 'ag-4',
    name: 'Kangra Valley Holidays',
    city: 'Dharamshala / McLeod Ganj',
    circuits: ['Dharamshala', 'McLeod Ganj', 'Triund Trek', 'Bir Billing'],
    rating: 4.9,
    tripsCompleted: 260,
    establishedYear: 2017,
    fleetCount: '9 Cabs & Activity Passes',
    bio: 'Specialists in Dhauladhar trekking, spiritual Tibetan tours, and paragliding tandem jumps in Bir Billing.',
  },
];

export default function AgenciesPage() {
  const [search, setSearch] = useState('');

  const filtered = verifiedAgencies.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.city.toLowerCase().includes(search.toLowerCase()) ||
      a.circuits.some((c) => c.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black text-white">TRAVETIC</span>
          </Link>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            <Link href="/explore" className="hover:text-white">Explore Packages</Link>
            <Link href="/plan" className="hover:text-white">Plan Trip</Link>
            <Link href="/partners" className="text-sky-400 hover:text-sky-300">For Agencies</Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Background-Verified Partners
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Verified Himachal Travel Agencies
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Direct access to registered local tour operators, fleet owners, and certified guides with zero intermediary markups.
          </p>

          <div className="mt-6 relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search agency name, city, or destination circuit..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Agency Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((agency) => (
            <div
              key={agency.id}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Local Partner
                    </span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{agency.name}</h3>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-white bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-800">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{agency.rating}</span>
                    <span className="text-[10px] text-slate-500">({agency.tripsCompleted} trips)</span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{agency.city}</span>
                  <span>•</span>
                  <span>Est. {agency.establishedYear}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {agency.bio}
                </p>

                {/* Fleet & Specialization */}
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2 mb-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Car className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span><strong>Active Fleet:</strong> {agency.fleetCount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Key Circuits:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {agency.circuits.map((c, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 text-[10px] border border-slate-800">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`/plan?destination=${encodeURIComponent(agency.circuits[0])}`}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 shadow-md shadow-emerald-500/20"
                >
                  <span>Request Custom Itinerary from this Agency</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
