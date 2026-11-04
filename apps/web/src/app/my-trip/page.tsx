'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Mountain,
  CheckCircle2,
  Star,
  ShieldCheck,
  MapPin,
  Car,
  Hotel,
  DollarSign,
  Phone,
  MessageCircle,
  ExternalLink,
  Award,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

const competingBids = [
  {
    id: 'bid-1',
    agencyName: 'Himalayan Crest Adventures',
    city: 'Manali',
    verified: true,
    rating: 4.9,
    reviewsCount: 142,
    badge: 'Recommended Best Value',
    headline: 'Complete 5-Day Luxury Manali & Sissu Tour with Dedicated Innova',
    totalPrice: 48500,
    vehicle: 'Private Innova Crysta (AC / Dedicated Driver)',
    stay: 'Apple Country Resort or equivalent 3-Star Deluxe (Balcony View)',
    mealPlan: 'Breakfast & Dinner (MAP Plan) Included',
    inclusions: [
      'Dedicated Innova Crysta for all 5 days (Chandigarh - Manali roundtrip)',
      'Atal Tunnel & Sissu transit permits included',
      'Solang Valley adventure point transfer',
      'Daily breakfast & gourmet dinner at hotel buffet',
      'Toll taxes, state road taxes, parking & driver night allowance',
    ],
    exclusions: ['Rohtang pass special permit fee (if requested)', 'Adventure sports tickets', '5% GST'],
    whatsappMessage: 'Hi, I saw your quote of ₹48,500 for the Manali 5D tour on Travetic and would like to confirm!',
  },
  {
    id: 'bid-2',
    agencyName: 'Pin Valley Expeditions',
    city: 'Old Manali',
    verified: true,
    rating: 4.8,
    reviewsCount: 96,
    badge: 'Budget Friendly',
    headline: 'Manali Scenic Experience with Authentic Riverside Mountain Lodge',
    totalPrice: 43900,
    vehicle: 'Private Sedan (Swift Dzire / Etios)',
    stay: 'Riverside Wooden Boutique Lodge, Old Manali',
    mealPlan: 'Daily Traditional Breakfast Included',
    inclusions: [
      'Dedicated Sedan for Chandigarh-Manali-Chandigarh transit',
      'Local sightseeing (Hadimba, Vashisht, Old Manali)',
      'Solang Valley day excursion',
      'Authentic cedar wooden cottage room',
      'Complimentary evening bonfire & local tea',
    ],
    exclusions: ['Dinners (can be ordered à la carte)', 'Activity passes', '5% GST'],
    whatsappMessage: 'Hi, I would like to enquire more about your ₹43,900 Manali package on Travetic.',
  },
  {
    id: 'bid-3',
    agencyName: 'Kullu Mountain Trails',
    city: 'Kullu',
    verified: true,
    rating: 4.9,
    reviewsCount: 118,
    badge: '4-Star Premium',
    headline: 'All-Inclusive 4-Star Mountain View Resort & High Pass Experience',
    totalPrice: 54000,
    vehicle: 'Private SUV (Mahindra Scorpio / Ertiga)',
    stay: '4-Star Luxury Pine Resort & Spa (Private Mountain Balcony)',
    mealPlan: 'Full MAP Plan (Breakfast + 4-Course Dinner)',
    inclusions: [
      'Premium SUV Chandigarh pickup and return transfer',
      'Atal Tunnel, Sissu waterfall & Solang snow point',
      'Welcome drinks & honeymoon cake setup',
      'Unlimited heated room radiators included',
      'Local certified guide for heritage walks',
    ],
    exclusions: ['Personal laundry', '5% GST'],
    whatsappMessage: 'Hi, I am interested in your 4-Star Premium Manali proposal on Travetic!',
  },
];

function MyTripContent() {
  const searchParams = useSearchParams();
  const enquiryId = searchParams.get('enquiryId') || 'TRV-HP-921';
  const [selectedBid, setSelectedBid] = useState<string>('bid-1');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-sky-500 flex items-center justify-center">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black text-white">TRAVETIC</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Trip Reference:</span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
              {enquiryId}
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 space-y-8">
        {/* Banner */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 mb-1">
              <ShieldCheck className="w-4 h-4" /> 3 Competing Offers Received
            </div>
            <h1 className="text-2xl font-black text-white">Compare Himachal Local Agency Offers</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Review vehicles, hotel categories, inclusions, and transparent quotes. Choose the best local partner for your trip.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs bg-slate-950 p-3 rounded-2xl border border-slate-800">
            <div>
              <span className="text-slate-500">Destination:</span>
              <div className="font-bold text-white">Manali & Solang Valley</div>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-slate-500">Duration:</span>
              <div className="font-bold text-white">4 Nights / 5 Days</div>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-slate-500">Travelers:</span>
              <div className="font-bold text-white">2 Adults</div>
            </div>
          </div>
        </div>

        {/* 3 Bids Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {competingBids.map((bid) => {
            const isSelected = selectedBid === bid.id;
            return (
              <div
                key={bid.id}
                className={`rounded-3xl border flex flex-col justify-between transition-all duration-300 relative ${
                  isSelected
                    ? 'bg-slate-900/90 border-emerald-500 ring-2 ring-emerald-500/30 shadow-2xl shadow-emerald-500/10'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                {bid.badge && (
                  <div className="absolute -top-3 left-6 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md">
                    {bid.badge}
                  </div>
                )}

                <div className="p-6">
                  {/* Agency Header */}
                  <div className="flex items-start justify-between gap-2 pt-1 mb-3">
                    <div>
                      <h3 className="text-base font-bold text-white">{bid.agencyName}</h3>
                      <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{bid.city}, Himachal Pradesh</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-white bg-slate-950 px-2 py-1 rounded-lg border border-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{bid.rating}</span>
                      <span className="text-[10px] text-slate-500">({bid.reviewsCount})</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 font-medium mb-4 leading-relaxed">
                    "{bid.headline}"
                  </p>

                  {/* Price Box */}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 mb-5">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Total Quotation</span>
                    <div className="text-2xl font-black text-emerald-400 font-mono mt-0.5">
                      {formatINR(bid.totalPrice, false)}
                    </div>
                    <span className="text-[10px] text-slate-400">All transfers, hotel & taxes included</span>
                  </div>

                  {/* Key Specifications */}
                  <div className="space-y-3 text-xs mb-5">
                    <div className="flex items-start gap-2 text-slate-300">
                      <Car className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Cab:</strong> {bid.vehicle}</span>
                    </div>

                    <div className="flex items-start gap-2 text-slate-300">
                      <Hotel className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Stay:</strong> {bid.stay}</span>
                    </div>

                    <div className="flex items-start gap-2 text-slate-300">
                      <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Meals:</strong> {bid.mealPlan}</span>
                    </div>
                  </div>

                  {/* Inclusions */}
                  <div className="pt-4 border-t border-slate-800/80 space-y-1.5 mb-4">
                    <div className="text-[10px] uppercase font-bold text-emerald-400 mb-1">Inclusions</div>
                    {bid.inclusions.map((inc, i) => (
                      <div key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <a
                    href={`https://wa.me/919816088990?text=${encodeURIComponent(bid.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Accept & Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default function MyTripPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">Loading Quote Comparison...</div>}>
      <MyTripContent />
    </Suspense>
  );
}
