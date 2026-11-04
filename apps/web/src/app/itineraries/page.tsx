'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import {
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Car,
  Hotel,
  Clock,
  Compass,
  CheckCircle2,
  Edit3,
  ArrowRight,
  RefreshCw,
  FileCheck,
  ShieldAlert,
} from 'lucide-react';
import { HIMACHAL_DESTINATIONS, formatINR } from '@travetic/shared';

interface ItineraryDayData {
  day_number: number;
  title: string;
  travel_time: string;
  description: string;
  activities: string[];
  stay: string;
}

function ItinerariesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [destination, setDestination] = useState<string>(
    searchParams.get('destination') || HIMACHAL_DESTINATIONS[0]
  );
  const [startingPoint, setStartingPoint] = useState('Chandigarh');
  const [durationDays, setDurationDays] = useState(4);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [transport, setTransport] = useState('Private Sedan (Dzire / Etios)');
  const [accommodation, setAccommodation] = useState('3-Star Deluxe Hotel');
  const [interests, setInterests] = useState<string[]>(['Sightseeing', 'Scenic Views']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeVersion, setActiveVersion] = useState(1);

  // Generated Days state (editable)
  const [itineraryDays, setItineraryDays] = useState<ItineraryDayData[]>([
    {
      day_number: 1,
      title: 'Chandigarh to Manali Scenic Transit via Kiratpur 4-Lane',
      travel_time: '7-8 Hours (~270 km)',
      description: 'Morning pickup from Chandigarh Railway Station or Airport. Drive along the newly commissioned Kiratpur-Nerchowk expressway, passing Bilaspur, Sundernagar Lake, and Pandoh Dam. Enter Kullu Valley along the Beas River.',
      activities: ['Pandoh Dam Viewpoint photo stop', 'Evening arrival in Manali & hotel check-in', 'Stroll along Old Manali or Mall Road for local trout dinner'],
      stay: 'Apple Country Resort or equivalent (3-Star Deluxe)',
    },
    {
      day_number: 2,
      title: 'Local Heritage & Hadimba Temple Sanctuary',
      travel_time: '2-3 Hours local sightseeing',
      description: 'Visit the 16th-century wooden Hadimba Devi Temple set amidst towering deodar cedars in Dhungri forest. Continue to Manu Temple in Old Manali and dip in the natural hot sulphur springs of Vashisht village.',
      activities: ['Hadimba Temple & Van Vihar pine stroll', 'Vashisht Hot Springs & ancient temple', 'Tibetan Monastery & local handicraft shopping at Mall Road'],
      stay: 'Apple Country Resort or equivalent (3-Star Deluxe)',
    },
    {
      day_number: 3,
      title: 'Solang Valley Adventure & Sissu via Atal Tunnel',
      travel_time: '4-5 Hours roundtrip through Atal Tunnel (9.02 km)',
      description: 'Full day excursion to Solang Valley snow sports point. Transit through the engineering marvel Atal Tunnel (Rohtang) into the rugged trans-Himalayan landscape of Sissu, Lahaul Valley.',
      activities: ['Paragliding / Zorbing / Snow tube activities at Solang', 'Drive through Atal Tunnel (world\'s longest tunnel above 10,000 ft)', 'Sissu Waterfall view and Chandra river suspension bridge walk'],
      stay: 'Apple Country Resort or equivalent (3-Star Deluxe)',
    },
    {
      day_number: 4,
      title: 'Kullu Shawl Weaving & Return Drive to Chandigarh',
      travel_time: '7-8 Hours return transit',
      description: 'Check out after breakfast. Stop at Kullu for authentic handloom Pashmina/Angora shawls and optional river rafting at Babeli before returning comfortably to Chandigarh.',
      activities: ['Kullu Shawl Weaving Cooperative Visit', 'White water river rafting in Beas (optional 7 km run)', 'Drop-off at Chandigarh by 7:00 PM for onward transit'],
      stay: 'Departure',
    },
  ]);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/itinerary/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          startingLocation: startingPoint,
          durationDays,
          adultsCount: adults,
          childrenCount: children,
          transportPreference: 'Private Sedan',
          accommodationPreference: '3-Star Deluxe',
          travelInterests: interests,
        }),
      });
      const result = await res.json();
      if (result.success && result.data?.days) {
        setItineraryDays(
          result.data.days.map((d: any) => ({
            day_number: d.day_number,
            title: d.title,
            travel_time: `${d.estimated_travel_time_hours || 4.5} Hours transit`,
            description: d.description,
            activities: d.activities || [],
            stay: d.accommodation_notes || accommodation,
          }))
        );
        setActiveVersion((v) => v + 1);
      }
    } catch (err) {
      console.error('Error generating itinerary:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleProceedToCosting = () => {
    router.push(`/costing?destination=${encodeURIComponent(destination)}&days=${durationDays}&pax=${adults}`);
  };

  return (
    <AppShell>
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Hybrid AI Travel Planner • Himachal Knowledge Base
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">AI Itinerary & Circuit Designer</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real mountain transit calculations, altitude rules, and agency rate synchronization.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleGenerateAI}
            disabled={isGenerating}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-emerald-500/25 transition flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating Itinerary...' : 'Regenerate with AI'}</span>
          </button>

          <button
            onClick={handleProceedToCosting}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-sky-500/25 transition flex items-center gap-1.5"
          >
            <span>Proceed to Costing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Parameters on Left, Live Editable Itinerary on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Parameters */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Trip Parameters</h3>
            <span className="text-[10px] text-emerald-400 font-semibold">Himachal Curated</span>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Destination Circuit</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {HIMACHAL_DESTINATIONS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Starting Point</label>
              <select
                value={startingPoint}
                onChange={(e) => setStartingPoint(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Chandigarh">Chandigarh</option>
                <option value="Delhi">Delhi NCR</option>
                <option value="Kalka">Kalka Railway Station</option>
                <option value="Manali">Direct at Manali</option>
                <option value="Shimla">Direct at Shimla</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Duration (Days)</label>
              <input
                type="number"
                min="2"
                max="15"
                value={durationDays}
                onChange={(e) => setDurationDays(parseInt(e.target.value) || 3)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Adults Count</label>
              <input
                type="number"
                min="1"
                value={adults}
                onChange={(e) => setAdults(parseInt(e.target.value) || 2)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Children</label>
              <input
                type="number"
                min="0"
                value={children}
                onChange={(e) => setChildren(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Transport Vehicle</label>
            <select
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Private Sedan (Dzire / Etios)">Private Sedan (Dzire / Etios)</option>
              <option value="SUV (Innova / Ertiga)">SUV (Innova / Ertiga)</option>
              <option value="Innova Crysta 4x2">Innova Crysta Luxury</option>
              <option value="Tempo Traveller (12-Seater)">Tempo Traveller (12-Seater)</option>
              <option value="4x4 Mahindra Thar (Spiti/High Passes)">4x4 Expedition Vehicle</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Accommodation Tier</label>
            <select
              value={accommodation}
              onChange={(e) => setAccommodation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Standard Homestay">Standard Homestay / Guest House</option>
              <option value="3-Star Deluxe Hotel">3-Star Deluxe Hotel</option>
              <option value="4-Star Luxury Resort">4-Star Luxury Mountain Resort</option>
              <option value="5-Star / Heritage Palace">5-Star Heritage Property</option>
            </select>
          </div>

          {/* AI Safety Banner */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <strong>Mountain Transit Verified:</strong> High altitude drive times and weather clearances are accounted for.
            </div>
          </div>
        </div>

        {/* Right Output: Day-by-Day Timeline */}
        <div className="lg:col-span-8 space-y-4">
          {/* Output Card Header */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span>Version {activeVersion} (Draft)</span>
                <span>•</span>
                <span className="text-emerald-400 font-semibold">{destination}</span>
              </div>
              <h2 className="text-base font-bold text-white mt-0.5">
                {durationDays} Days / {durationDays - 1} Nights Complete Experience
              </h2>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400">Estimated Cost Range:</span>
              <div className="text-sm font-black text-emerald-400">
                ₹38,000 — ₹46,000 <span className="text-[10px] text-slate-400">Total</span>
              </div>
            </div>
          </div>

          {/* Days Accordion / Cards */}
          <div className="space-y-3">
            {itineraryDays.map((day, idx) => (
              <div
                key={day.day_number}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-black text-xs">
                      D{day.day_number}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">{day.title}</h3>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                        <Clock className="w-3 h-3 text-sky-400" />
                        <span>Transit Time: {day.travel_time}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    title="Edit Day Details"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {day.description}
                </p>

                {/* Key activities list */}
                <div className="pt-2 border-t border-slate-800/80">
                  <div className="text-[10px] uppercase font-bold text-slate-500 mb-1.5">Scheduled Activities</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {day.activities.map((act, actIdx) => (
                      <div key={actIdx} className="text-xs text-slate-300 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Hotel className="w-3.5 h-3.5 text-emerald-400" />
                    <strong>Overnight:</strong> {day.stay}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function ItinerariesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">Loading AI Travel Planner...</div>}>
      <ItinerariesContent />
    </Suspense>
  );
}
