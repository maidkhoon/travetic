'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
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
  Plus,
  Minus,
  Navigation,
} from 'lucide-react';
import { HIMACHAL_DESTINATIONS, formatINR } from '@travetic/shared';
import { CustomerNavbar } from '@/components/layout/CustomerNavbar';
import { CustomerFooter } from '@/components/layout/CustomerFooter';

const durationOptions = [3, 4, 5, 7, 10];
const budgetPresets = [
  { label: '₹25k - ₹40k', value: '35000' },
  { label: '₹40k - ₹60k', value: '50000' },
  { label: '₹60k - ₹90k', value: '75000' },
  { label: '₹90k+', value: '110000' },
];

const vehicleOptions = [
  { id: 'sedan', label: 'Sedan (Dzire/Etios)', desc: 'Best for 2-3 pax' },
  { id: 'suv', label: 'Innova Crysta', desc: 'Luxury mountain comfort' },
  { id: '4x4', label: '4x4 Thar / Scorpio', desc: 'Spiti / Offroad passes' },
  { id: 'tempo', label: 'Tempo (12-Seater)', desc: 'Best for groups' },
];

const stayOptions = [
  { id: 'homestay', label: 'Authentic Homestay', desc: 'Local wooden Himachali vibes' },
  { id: '3star', label: '3-Star Deluxe Hotel', desc: 'Balcony view + MAP meals' },
  { id: '4star', label: '4-Star Luxury Resort', desc: 'Premium heated pine cottage' },
];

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
  const [budget, setBudget] = useState('50000');
  const [vehicle, setVehicle] = useState('suv');
  const [stayTier, setStayTier] = useState('3star');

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
      <CustomerNavbar badgeText="AI Trip Matchmaker" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full">
        {submitted ? (
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/95 border border-slate-800 text-center space-y-5 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Enquiry Dispatched • Reference: TRV-HP-921
              </div>
              <h1 className="text-xl sm:text-3xl font-extrabold text-white mt-1">
                Your Himachal Trip Request Has Been Dispatched!
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Travetic Intelligence has analyzed your circuit for <strong className="text-emerald-400">{destination}</strong> and matched your enquiry with <strong>3 verified local Himachal travel agencies</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-left max-w-sm mx-auto space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Trip Circuit:</span>
                <strong className="text-white">{destination} ({durationDays} Days)</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Starting From:</span>
                <strong className="text-white">{startingPoint}</strong>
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

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/my-trip?enquiryId=TRV-HP-921"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition active:scale-95"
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
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] sm:text-xs font-bold mb-2.5">
                <Sparkles className="w-3.5 h-3.5" /> AI-Powered Local Agency Matching
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Plan Your Himachal Trip
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
                Fill your travel preferences below. Get 3 competitive proposals from verified local operators without middleman markup.
              </p>
            </div>

            <form
              onSubmit={handleSubmitEnquiry}
              className="p-5 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-2xl"
            >
              {/* Circuit & Start Point */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 pb-2 border-b border-slate-800">
                  <MapPin className="w-4 h-4" /> 1. Destination & Starting City
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">
                      Destination Circuit
                    </label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {HIMACHAL_DESTINATIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1.5">
                      Pickup / Starting Point
                    </label>
                    <select
                      value={startingPoint}
                      onChange={(e) => setStartingPoint(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Chandigarh">Chandigarh (Airport / Station)</option>
                      <option value="Delhi">Delhi NCR (Pickup at Home/Airport)</option>
                      <option value="Kalka">Kalka Railway Station</option>
                      <option value="Manali">Direct at Manali</option>
                      <option value="Shimla">Direct at Shimla</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Duration Pills */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase">
                  Trip Duration (Days)
                </label>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                  {durationOptions.map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() => setDurationDays(days)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 active:scale-95 ${
                        durationDays === days
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25 ring-2 ring-emerald-500/30'
                          : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
              </div>

              {/* Travelers Stepper (Mobile-Friendly) */}
              <div className="space-y-3">
                <label className="block text-[11px] font-bold text-slate-300 uppercase">
                  Travelers
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {/* Adults Stepper */}
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">Adults</span>
                      <span className="text-[10px] text-slate-400">Age 12+ yrs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white active:scale-90"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-bold text-sm text-emerald-400 font-mono">
                        {adults}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdults(adults + 1)}
                        className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white active:scale-90"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Children Stepper */}
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">Children</span>
                      <span className="text-[10px] text-slate-400">Below 12 yrs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white active:scale-90"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-bold text-sm text-emerald-400 font-mono">
                        {children}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildren(children + 1)}
                        className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white active:scale-90"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Budget Quick Select */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-slate-300 uppercase">
                    Approximate Trip Budget
                  </label>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    {formatINR(budget, false)}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {budgetPresets.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      onClick={() => setBudget(b.value)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-semibold text-center transition active:scale-95 ${
                        budget === b.value
                          ? 'bg-emerald-500 text-white ring-2 ring-emerald-500/40 shadow-sm'
                          : 'bg-slate-950 border border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Vehicle Preference (Touch Cards) */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase">
                  Preferred Mountain Cab
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {vehicleOptions.map((v) => {
                    const isSelected = vehicle === v.id;
                    return (
                      <div
                        key={v.id}
                        onClick={() => setVehicle(v.id)}
                        className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                          isSelected
                            ? 'bg-emerald-500/10 border-emerald-500 text-white ring-1 ring-emerald-500/30'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Car className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                          <div>
                            <div className="text-xs font-bold text-white">{v.label}</div>
                            <div className="text-[10px] text-slate-400">{v.desc}</div>
                          </div>
                        </div>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-slate-700'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Accommodation Preference */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase">
                  Hotel / Stay Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {stayOptions.map((s) => {
                    const isSelected = stayTier === s.id;
                    return (
                      <div
                        key={s.id}
                        onClick={() => setStayTier(s.id)}
                        className={`p-3 rounded-2xl border cursor-pointer transition flex sm:flex-col justify-between sm:justify-start ${
                          isSelected
                            ? 'bg-emerald-500/10 border-emerald-500 text-white ring-1 ring-emerald-500/30'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold text-white">{s.label}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{s.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Traveller Contact */}
              <div className="space-y-3.5 pt-3 border-t border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                  <User className="w-4 h-4" /> 2. Traveller Contact Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98160 00000"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                    Special Notes or Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Honeymoon couple, need river-facing cottage in Jibhi with bonfire..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Trust Box */}
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Travetic Privacy Guarantee:</strong> Your enquiry is dispatched to maximum 3 verified Himachal agencies. No public phone leakage or random spam calls.
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 sm:py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-white" />
                    <span>Matching Verified Local Agencies...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Find My 3 Agency Matches Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </main>

      <CustomerFooter />
    </div>
  );
}

export default function PlanTripPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading Trip Planner...</div>}>
      <PlanContent />
    </Suspense>
  );
}
