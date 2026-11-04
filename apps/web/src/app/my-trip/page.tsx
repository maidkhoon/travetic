'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Star,
  ShieldCheck,
  MapPin,
  Car,
  Hotel,
  MessageCircle,
  Award,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  Table,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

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
    vehicle: 'Private Innova Crysta (AC / Mountain Driver)',
    stay: 'Apple Country Resort or equivalent 3-Star Deluxe (Balcony View)',
    mealPlan: 'Breakfast & Gourmet Dinner (MAP Plan)',
    inclusions: [
      'Dedicated Innova Crysta for all 5 days (Chandigarh - Manali roundtrip)',
      'Atal Tunnel & Sissu transit permits included',
      'Solang Valley adventure point transfer',
      'Daily buffet breakfast & gourmet dinner',
      'Toll taxes, state road taxes, parking & driver night allowance',
    ],
    exclusions: ['Rohtang pass special permit fee (if requested)', 'Adventure sports tickets', '5% GST'],
    whatsappMessage: 'Hi Himalayan Crest, I saw your quote of ₹48,500 for the Manali 5D tour on Travetic and would like to proceed!',
    phone: '+91 98160 88990',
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
    whatsappMessage: 'Hi Pin Valley Expeditions, I would like to enquire about your ₹43,900 Manali package on Travetic.',
    phone: '+91 98160 11223',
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
    whatsappMessage: 'Hi Kullu Mountain Trails, I am interested in your 4-Star Premium Manali proposal of ₹54,000 on Travetic!',
    phone: '+91 98160 44556',
  },
];

function MyTripContent() {
  const searchParams = useSearchParams();
  const enquiryId = searchParams.get('enquiryId') || 'TRV-HP-921';
  const [selectedBid, setSelectedBid] = useState<string>('bid-1');
  const [showMatrix, setShowMatrix] = useState<boolean>(false);

  const activeBidObj = competingBids.find((b) => b.id === selectedBid) || competingBids[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <CustomerNavbar badgeText="Compare 3 Quotes" />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1 space-y-6 sm:space-y-8 pb-32 sm:pb-16">
        {/* Banner with Circuit Details */}
        <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-emerald-400 mb-1">
              <ShieldCheck className="w-4 h-4" /> 3 Verified Local Proposals Received
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white">
              Compare Himachal Agency Offers
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Ref: <span className="text-emerald-400 font-mono font-bold">{enquiryId}</span> • Direct operator rates without OTA commission.
            </p>
          </div>

          <div className="w-full md:w-auto flex items-center justify-between sm:justify-start gap-3 text-xs bg-slate-950 p-3 rounded-2xl border border-slate-800">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Circuit</span>
              <div className="font-bold text-white text-xs">Manali & Solang</div>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Duration</span>
              <div className="font-bold text-white text-xs">5 Days</div>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Pax</span>
              <div className="font-bold text-white text-xs">2 Adults</div>
            </div>
          </div>
        </div>

        {/* Mobile View: Quick Bid Selector Pills */}
        <div className="lg:hidden space-y-2">
          <div className="flex items-center justify-between text-xs px-1">
            <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">
              Select Quote to Inspect
            </span>
            <button
              onClick={() => setShowMatrix(!showMatrix)}
              className="text-emerald-400 font-semibold flex items-center gap-1 text-[11px]"
            >
              <Table className="w-3.5 h-3.5" />
              <span>{showMatrix ? 'Hide Side-by-Side' : 'Compare Side-by-Side'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {competingBids.map((b) => {
              const isSelected = selectedBid === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => {
                    setSelectedBid(b.id);
                    setShowMatrix(false);
                  }}
                  className={`px-3 py-2 rounded-2xl text-left shrink-0 transition active:scale-95 border ${
                    isSelected
                      ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase text-emerald-400">{b.badge}</div>
                  <div className="text-xs font-bold text-white leading-tight mt-0.5">{b.agencyName}</div>
                  <div className="text-xs font-mono font-black text-emerald-400 mt-1">
                    {formatINR(b.totalPrice, false)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Side-by-Side Comparison Matrix for Mobile */}
        {showMatrix && (
          <div className="lg:hidden p-4 rounded-3xl bg-slate-900 border border-emerald-500/30 overflow-x-auto shadow-2xl animate-in fade-in duration-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
              <Table className="w-3.5 h-3.5" /> Quick Comparison Matrix
            </h3>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase">
                  <th className="py-2 pr-3">Feature</th>
                  {competingBids.map((b) => (
                    <th key={b.id} className="py-2 px-2 text-white font-bold whitespace-nowrap">
                      {b.agencyName.split(' ')[0]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-[11px]">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-400">Total Price</td>
                  {competingBids.map((b) => (
                    <td key={b.id} className="py-2.5 px-2 font-mono font-bold text-emerald-400 whitespace-nowrap">
                      {formatINR(b.totalPrice, false)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-400">Cab Type</td>
                  {competingBids.map((b) => (
                    <td key={b.id} className="py-2.5 px-2 text-slate-200">
                      {b.vehicle.split('(')[0]}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-400">Stay Category</td>
                  {competingBids.map((b) => (
                    <td key={b.id} className="py-2.5 px-2 text-slate-200">
                      {b.stay.includes('4-Star') ? '4-Star Luxury' : '3-Star Deluxe'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-400">Meals Included</td>
                  {competingBids.map((b) => (
                    <td key={b.id} className="py-2.5 px-2 text-slate-200">
                      {b.mealPlan.includes('Dinner') ? 'Breakfast + Dinner' : 'Breakfast'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-400">Action</td>
                  {competingBids.map((b) => (
                    <td key={b.id} className="py-2.5 px-2">
                      <a
                        href={`https://wa.me/919816088990?text=${encodeURIComponent(b.whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-bold text-[10px] whitespace-nowrap inline-flex items-center gap-1 shadow"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>Chat</span>
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* 3 Bids Responsive Grid (Full cards on desktop, filtered on mobile or full list) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {competingBids.map((bid) => {
            const isSelected = selectedBid === bid.id;
            return (
              <div
                key={bid.id}
                onClick={() => setSelectedBid(bid.id)}
                className={`rounded-3xl border flex flex-col justify-between transition-all duration-300 relative cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900/95 border-emerald-500 ring-2 ring-emerald-500/30 shadow-2xl shadow-emerald-500/10'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                {bid.badge && (
                  <div className="absolute -top-3 left-6 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-md">
                    {bid.badge}
                  </div>
                )}

                <div className="p-5 sm:p-6">
                  {/* Agency Header */}
                  <div className="flex items-start justify-between gap-2 pt-1 mb-3">
                    <div>
                      <h3 className="text-base font-bold text-white">{bid.agencyName}</h3>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{bid.city}, Himachal Pradesh</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-white bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{bid.rating}</span>
                      <span className="text-[10px] text-slate-400 font-normal">({bid.reviewsCount})</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 font-medium mb-4 leading-relaxed italic">
                    &ldquo;{bid.headline}&rdquo;
                  </p>

                  {/* Price Box */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950 border border-slate-800 mb-4">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Quotation</span>
                    <div className="text-2xl font-black text-emerald-400 font-mono mt-0.5">
                      {formatINR(bid.totalPrice, false)}
                    </div>
                    <span className="text-[10px] text-slate-400">All transfers, hotel, permits & driver included</span>
                  </div>

                  {/* Key Specifications */}
                  <div className="space-y-2.5 text-xs mb-4">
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
                  <div className="pt-3.5 border-t border-slate-800/80 space-y-1.5 mb-2">
                    <div className="text-[10px] uppercase font-bold text-emerald-400 mb-1">
                      Included In This Quote
                    </div>
                    {bid.inclusions.map((inc, i) => (
                      <div key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action Button */}
                <div className="p-5 sm:p-6 pt-0">
                  <a
                    href={`https://wa.me/919816088990?text=${encodeURIComponent(bid.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition"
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

      {/* Mobile Sticky Bottom Floating Action Bar */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-3 shadow-2xl safe-area-bottom">
        <div className="max-w-md mx-auto flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Selected Quote:</div>
            <div className="text-xs font-bold text-white truncate max-w-[150px]">
              {activeBidObj.agencyName}
            </div>
            <div className="text-sm font-black text-emerald-400 font-mono">
              {formatINR(activeBidObj.totalPrice, false)}
            </div>
          </div>

          <a
            href={`https://wa.me/919816088990?text=${encodeURIComponent(activeBidObj.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs shadow-md shadow-emerald-500/25 flex items-center gap-1.5 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      <CustomerFooter />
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
