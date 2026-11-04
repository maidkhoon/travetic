'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Mountain,
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Search,
  Star,
  ShieldCheck,
  ArrowRight,
  Filter,
  CheckCircle2,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

const marketPackages = [
  {
    id: 'exp-1',
    title: 'Manali & Solang Snow Valley with Atal Tunnel Sissu',
    destination: 'Manali & Solang Valley',
    duration: '4 Nights / 5 Days',
    price: 18500,
    rating: 4.9,
    reviews: 142,
    badge: 'Trending Snow Circuit',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    highlights: ['Atal Tunnel & Sissu transit', 'Solang Valley snow activities', '3-Star Deluxe hotel with mountain balcony', 'Private Cab from Chandigarh'],
    agenciesAvailable: 4,
  },
  {
    id: 'exp-2',
    title: 'Spiti Valley Complete 4x4 Offroad Circuit Expedition',
    destination: 'Spiti Valley',
    duration: '6 Nights / 7 Days',
    price: 38000,
    rating: 5.0,
    reviews: 89,
    badge: 'High-Altitude Adventure',
    image: 'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=800&q=80',
    highlights: ['Key Monastery & Kibber Sanctuary', 'Chandratal Lake camping', 'Highest Post Office (Hikkim 14,567 ft)', 'Modified 4x4 Thar with mountain driver'],
    agenciesAvailable: 3,
  },
  {
    id: 'exp-3',
    title: 'Untouched Karsog Valley Apple Orchard & Temple Trail',
    destination: 'Karsog Valley, Mandi',
    duration: '3 Nights / 4 Days',
    price: 14500,
    rating: 4.8,
    reviews: 64,
    badge: 'Peaceful Offbeat Retreat',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    highlights: ['Authentic wooden Himachali homestay', 'Mamleshwar 5000-yr Akhand Dhuni', 'Organic apple orchard walk', 'Traditional Himachali Dham meals'],
    agenciesAvailable: 3,
  },
  {
    id: 'exp-4',
    title: 'Shimla Heritage Ridge & Kufri Pine Forest Getaway',
    destination: 'Shimla & Kufri',
    duration: '2 Nights / 3 Days',
    price: 12800,
    rating: 4.7,
    reviews: 210,
    badge: 'Colonial Heritage Tour',
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80',
    highlights: ['Christ Church & Mall Road stroll', 'Kufri adventure horse trail', 'Jakhoo temple cable car', 'Private transfer from Kalka/Chandigarh'],
    agenciesAvailable: 5,
  },
  {
    id: 'exp-5',
    title: 'Dharamshala, McLeod Ganj & Kangra Tea Valley',
    destination: 'Dharamshala & McLeod Ganj',
    duration: '3 Nights / 4 Days',
    price: 15900,
    rating: 4.9,
    reviews: 118,
    badge: 'Spiritual & Scenic',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
    highlights: ['Dalai Lama Temple complex', 'Bhagsunath Waterfall trek', 'Kangra tea garden visit', 'St. John in the Wilderness church'],
    agenciesAvailable: 4,
  },
  {
    id: 'exp-6',
    title: 'Jibhi Riverside Cottages & Jalori Pass Serolsar Lake',
    destination: 'Jibhi & Tirthan Valley',
    duration: '3 Nights / 4 Days',
    price: 16500,
    rating: 4.9,
    reviews: 95,
    badge: 'Riverside Eco-Retreat',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    highlights: ['Wood & stone river cottage', 'Jalori Pass 10,800 ft trek', 'Serolsar Lake crystal water walk', 'Tirthan river trout angling'],
    agenciesAvailable: 3,
  },
];

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState('All');

  const filtered = marketPackages.filter((pkg) => {
    const matchDest = selectedDestination === 'All' || pkg.destination.includes(selectedDestination);
    const matchSearch =
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDest && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Marketplace Navigation */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-white">TRAVETIC</span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Explore Marketplace
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/explore" className="text-emerald-400 font-bold">
              Explore Packages
            </Link>
            <Link href="/plan" className="hover:text-emerald-400 transition">
              AI Trip Planner
            </Link>
            <Link href="/agencies" className="hover:text-emerald-400 transition">
              Verified Agencies
            </Link>
            <Link href="/partners" className="hover:text-emerald-400 transition text-sky-400">
              For Travel Agencies
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/plan"
              className="text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get 3 Free Agency Quotes</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="py-12 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Local Himachal Travel Operators
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Discover Himachal Pradesh with <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">Direct Local Prices</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            Skip OTA middleman markups. Connect directly with certified local agencies in Manali, Shimla, Karsog, and Spiti who manage your trip on the ground.
          </p>

          {/* Search & Filter Bar */}
          <div className="mt-8 p-3 rounded-2xl bg-slate-900 border border-slate-800 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-3 shadow-xl">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search circuit, destination, or attraction..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-2 focus:outline-none w-full sm:w-auto"
              >
                <option value="All">All Destinations</option>
                <option value="Manali">Manali & Solang</option>
                <option value="Spiti">Spiti Valley</option>
                <option value="Karsog">Karsog Valley</option>
                <option value="Shimla">Shimla & Kufri</option>
                <option value="Dharamshala">Dharamshala</option>
                <option value="Jibhi">Jibhi & Tirthan</option>
              </select>

              <Link
                href="/plan"
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold whitespace-nowrap transition"
              >
                Custom Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Package Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-white">Curated Himachal Circuits</h2>
            <p className="text-xs text-slate-400 mt-0.5">Showing {filtered.length} verified packages ready for competitive local quotation</p>
          </div>
          <Link href="/plan" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
            Build Custom AI Itinerary <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 overflow-hidden flex flex-col justify-between transition group shadow-lg"
            >
              <div>
                {/* Image & Badge */}
                <div className="relative h-48 w-full bg-slate-800 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                    {pkg.badge}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded-lg text-xs font-bold text-white flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{pkg.rating}</span>
                    <span className="text-[10px] text-slate-400">({pkg.reviews})</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                    <span className="flex items-center gap-1 font-semibold text-emerald-400">
                      <MapPin className="w-3.5 h-3.5" /> {pkg.destination}
                    </span>
                    <span>{pkg.duration}</span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition leading-snug mb-3">
                    {pkg.title}
                  </h3>

                  <div className="space-y-1.5 mb-4">
                    {pkg.highlights.map((h, i) => (
                      <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="p-5 pt-0 border-t border-slate-800/80 flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Starting from</span>
                  <div className="text-lg font-black text-white font-mono">
                    {formatINR(pkg.price, false)}
                    <span className="text-xs font-normal text-slate-400"> / person</span>
                  </div>
                </div>

                <Link
                  href={`/plan?destination=${encodeURIComponent(pkg.destination)}&packageTitle=${encodeURIComponent(pkg.title)}`}
                  className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition flex items-center gap-1 shadow-md shadow-emerald-500/20 active:scale-95"
                >
                  <span>Request Quotes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        Travetic Explore — Two-Sided Travel Marketplace for Himachal Pradesh • travetic.com © 2026
      </footer>
    </div>
  );
}
