'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Mountain,
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Car,
  Hotel,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  User,
  Mail,
} from 'lucide-react';
import { HIMACHAL_DESTINATIONS, formatINR } from '@travetic/shared';

function PlanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [destination, setDestination] = useState<string>(
    searchParams.get('destination') || HIMACHAL_DESTINATIONS[0]
  );
  const [startingPoint, setStartingPoint] = useState('Chandigarh');
  const [durationDays, setDurationDays] = useState(4);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [budget, setBudget] = useState('45000');
  const [vehicle, setVehicle] = useState('Private Sedan (Dzire / Etios)');
  const [stayTier, setStayTier] = useState('3-Star Deluxe Hotel');

  // Contact Info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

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
            <Link href="/agencies" className="hover:text-white">Verified Agencies</Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1">
        {submitted ? (
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Enquiry Confirmed • Reference: TRV-HP-921</div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Your Himachal Trip Request Has Been Dispatched!
              </h1>
              <p className="mt-2 text-sm text-slate-300 max-w-lg mx-auto">
                Travetic Intelligence has analyzed your itinerary for <strong className="text-emerald-400">{destination}</strong> and matched your request with <strong>3 verified local Himachal travel agencies</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 text-left max-w-md mx-auto space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Trip Circuit:</span>
                <strong className="text-white">{destination} ({durationDays} Days)</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Travelers:</span>
                <strong className="text-white">{adults} Adults, {children} Children</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Budget:</span>
                <strong className="text-emerald-400">{formatINR(budget, false)}</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Contact Phone:</span>
                <strong className="text-white">{phone}</strong>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/my-trip?enquiryId=TRV-HP-921"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition"
              >
                <span>View & Compare 3 Agency Quotes</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/explore"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Return to Marketplace
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" /> AI-Powered Travel Matchmaker
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Plan Your Customized Himachal Tour
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Enter your trip preferences. AI will draft your itinerary and match up to 3 verified local operators to submit competitive quotations.
              </p>
            </div>

            <form onSubmit={handleSubmitEnquiry} className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 pb-3 border-b border-slate-800">
                1. Trip Preferences
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Destination Circuit</label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {HIMACHAL_DESTINATIONS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Starting Location</label>
                  <select
                    value={startingPoint}
                    onChange={(e) => setStartingPoint(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Chandigarh">Chandigarh (Railway / Airport)</option>
                    <option value="Delhi">Delhi NCR</option>
                    <option value="Kalka">Kalka Station</option>
                    <option value="Manali">Direct at Manali</option>
                    <option value="Shimla">Direct at Shimla</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Duration (Days)</label>
                  <input
                    type="number"
                    min="2"
                    max="15"
                    value={durationDays}
                    onChange={(e) => setDurationDays(parseInt(e.target.value) || 3)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Adults</label>
                  <input
                    type="number"
                    min="1"
                    value={adults}
                    onChange={(e) => setAdults(parseInt(e.target.value) || 2)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Children</label>
                  <input
                    type="number"
                    min="0"
                    value={children}
                    onChange={(e) => setChildren(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Preferred Vehicle</label>
                  <select
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="Private Sedan (Dzire / Etios)">Private Sedan (Dzire / Etios)</option>
                    <option value="SUV (Innova / Ertiga)">SUV (Innova / Ertiga)</option>
                    <option value="Innova Crysta 4x2">Innova Crysta Luxury</option>
                    <option value="Tempo Traveller (12-Seater)">Tempo Traveller (12-Seater)</option>
                    <option value="4x4 Mahindra Thar">4x4 Mountain Vehicle</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Accommodation Style</label>
                  <select
                    value={stayTier}
                    onChange={(e) => setStayTier(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="Standard Homestay">Authentic Homestay / Guest House</option>
                    <option value="3-Star Deluxe Hotel">3-Star Deluxe Hotel (MAP Plan)</option>
                    <option value="4-Star Luxury Resort">4-Star Mountain View Resort</option>
                    <option value="5-Star Heritage Property">5-Star Heritage Palace</option>
                  </select>
                </div>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 pt-4 pb-3 border-b border-slate-800">
                2. Traveller Contact Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Your Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Mobile / WhatsApp Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98160 00000"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">Special Preferences or Notes (Optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Honeymoon couple, need river-facing room in Old Manali with candle light dinner..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong>Anti-Spam Guarantee:</strong> Your number is shared only with up to 3 verified Himachal agencies who submit quotes for your review.
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Submitting to Himachal Agency Network...' : 'Submit & Receive 3 Local Agency Offers'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">Loading Trip Planner...</div>}>
      <PlanContent />
    </Suspense>
  );
}
