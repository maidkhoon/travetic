'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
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
  X,
  Compass,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

const destinationChips = [
  { id: 'All', label: 'All Circuits' },
  { id: 'Manali', label: 'Manali & Solang' },
  { id: 'Spiti', label: 'Spiti Valley' },
  { id: 'Karsog', label: 'Karsog Valley' },
  { id: 'Shimla', label: 'Shimla & Kufri' },
  { id: 'Dharamshala', label: 'Dharamshala' },
  { id: 'Jibhi', label: 'Jibhi & Tirthan' },
];

const marketPackages = [
  {
    id: 'exp-1',
    title: 'Manali & Solang Snow Valley with Atal Tunnel Sissu',
    destination: 'Manali & Solang Valley',
    destKey: 'Manali',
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
    destKey: 'Spiti',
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
    destKey: 'Karsog',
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
    destKey: 'Shimla',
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
    destKey: 'Dharamshala',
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
    destKey: 'Jibhi',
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
    const matchDest =
      selectedDestination === 'All' ||
      pkg.destination.toLowerCase().includes(selectedDestination.toLowerCase()) ||
      pkg.destKey === selectedDestination;
    const matchSearch =
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDest && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Shared Responsive Header */}
      <CustomerNavbar badgeText="Explore Marketplace" />

      {/* Hero Banner with Mobile Optimization */}
      <section className="py-8 sm:py-14 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] sm:text-xs font-bold mb-3 sm:mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Local Himachal Travel Operators
          </div>
          
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Discover Himachal Pradesh with <br className="hidden xs:inline" />
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">Direct Local Prices</span>
          </h1>
          
          <p className="mt-2.5 text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Skip OTA middleman markups. Connect directly with certified local agencies in Manali, Shimla, Karsog, and Spiti who manage your trip on the ground.
          </p>

          {/* Search Bar - Touch-Optimized for Mobile */}
          <div className="mt-6 sm:mt-8 max-w-2xl mx-auto">
            <div className="relative flex items-center shadow-2xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Manali, Spiti, Karsog, or snow tour..."
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl pl-10 pr-10 py-3 sm:py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-inner"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Horizontal Scrollable Filter Chips for Mobile View */}
          <div className="mt-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 justify-start sm:justify-center">
              {destinationChips.map((chip) => {
                const isSelected = selectedDestination === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSelectedDestination(chip.id)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition shrink-0 active:scale-95 ${
                      isSelected
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25 ring-2 ring-emerald-500/40'
                        : 'bg-slate-900/90 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile CTA Strip: Plan Custom Trip */}
      <section className="bg-slate-900/60 border-b border-slate-800/80 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col xs:flex-row items-center justify-between gap-2.5 text-center xs:text-left">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs text-slate-300">
              Want a personalized itinerary? <strong className="text-white">Get 3 local agency quotes in minutes.</strong>
            </span>
          </div>
          <Link
            href="/plan"
            className="w-full xs:w-auto px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition shadow-md shadow-emerald-500/20 text-center"
          >
            Start Free AI Planner
          </Link>
        </div>
      </section>

      {/* Package Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Curated Himachal Packages</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {filtered.length} verified packages with local operator support
            </p>
          </div>
          <Link
            href="/plan"
            className="hidden sm:flex text-xs font-bold text-emerald-400 hover:text-emerald-300 items-center gap-1"
          >
            <span>Custom Itinerary</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 px-4 bg-slate-900/50 rounded-3xl border border-slate-800">
            <Compass className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">No circuits found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Try searching for a different destination or reset the filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedDestination('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-emerald-400 hover:bg-slate-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 overflow-hidden flex flex-col justify-between transition group shadow-lg"
              >
                <div>
                  {/* Image & Badges */}
                  <div className="relative h-44 sm:h-48 w-full bg-slate-800 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-slate-950/85 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                      {pkg.badge}
                    </div>
                    <div className="absolute bottom-2.5 right-2.5 bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded-lg text-[11px] font-bold text-white flex items-center gap-1 shadow">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{pkg.rating}</span>
                      <span className="text-[10px] text-slate-400 font-normal">({pkg.reviews})</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                      <span className="flex items-center gap-1 font-semibold text-emerald-400">
                        <MapPin className="w-3.5 h-3.5" /> {pkg.destination}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-slate-300">
                        <Calendar className="w-3 h-3 text-slate-400" /> {pkg.duration}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-emerald-300 transition">
                      {pkg.title}
                    </h3>

                    {/* Highlights List - 2 key points on mobile */}
                    <div className="mt-3 space-y-1.5 text-slate-400 text-xs">
                      {pkg.highlights.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1 text-[11px] sm:text-xs text-slate-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Price & Mobile-Friendly CTA */}
                <div className="p-4 sm:p-5 pt-0">
                  <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Starting from</span>
                      <div className="text-base sm:text-lg font-black text-white font-mono">
                        {formatINR(pkg.price, false)}
                        <span className="text-[10px] text-slate-400 font-normal"> / person</span>
                      </div>
                    </div>

                    <Link
                      href={`/plan?destination=${encodeURIComponent(pkg.destination)}`}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-500/20 flex items-center gap-1 transition"
                    >
                      <span>Get 3 Quotes</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400 text-center sm:text-left flex items-center justify-center sm:justify-start gap-1">
                    <ShieldCheck className="w-3 h-3 text-sky-400" />
                    <span>{pkg.agenciesAvailable} verified Himachal operators can serve this route</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Customer Shared Footer with Mobile Safe Area */}
      <CustomerFooter />
    </div>
  );
}
