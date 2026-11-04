'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import {
  Package,
  Plus,
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  FileCheck2,
  Sparkles,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

const initialPackages = [
  {
    id: 'pkg-1',
    name: 'Manali & Solang Snow Adventure Special',
    destination: 'Manali & Solang Valley',
    duration: '4 Nights / 5 Days',
    baseCost: 35000,
    category: 'Leisure & Adventure',
    inclusions: ['3-Star Deluxe Hotel (MAP Plan)', 'Private Sedan for all transfers', 'Atal Tunnel & Sissu excursion', 'Local sightseeing permits'],
    exclusions: ['Paragliding / adventure sport gear', 'Personal laundry & heater charges', '5% GST'],
  },
  {
    id: 'pkg-2',
    name: 'Shimla Colonial Heritage & Kufri Pine Retreat',
    destination: 'Shimla & Kufri',
    duration: '2 Nights / 3 Days',
    baseCost: 24000,
    category: 'Honeymoon & Heritage',
    inclusions: ['4-Star Mountain View Resort', 'Private Cab from Chandigarh/Kalka', 'Mall Road & Ridge walking tour', 'Kufri adventure park day'],
    exclusions: ['Toy train tickets', 'Monument entry tickets', '5% GST'],
  },
  {
    id: 'pkg-3',
    name: 'Karsog Valley Offbeat Apple Orchard Experience',
    destination: 'Karsog Valley, Mandi',
    duration: '3 Nights / 4 Days',
    baseCost: 28000,
    category: 'Offbeat & Cultural',
    inclusions: ['Traditional Wooden Homestay stay', 'All meals (Traditional Himachali Dham)', 'Mamleshwar & Kamaksha temple visits', 'Guided orchard walks'],
    exclusions: ['Personal vehicle fuel', 'Tips & porterage', '5% GST'],
  },
  {
    id: 'pkg-4',
    name: 'Spiti Valley Complete 4x4 Circuit Expedition',
    destination: 'Spiti Valley',
    duration: '6 Nights / 7 Days',
    baseCost: 110000,
    category: 'High Altitude Expedition',
    inclusions: ['Modified 4x4 Thar / Scorpio with mountain driver', 'Verified Homestays in Kaza, Tabo & Kibber', 'Chandratal Lake camping', 'Inner Line permits'],
    exclusions: ['Emergency oxygen cylinders (on demand)', 'Monastery camera fees', '5% GST'],
  },
];

export default function PackagesPage() {
  const [packages] = useState(initialPackages);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = packages.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Tour Package Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Pre-assembled master itineraries, inclusions, exclusions, and baseline costs.
          </p>
        </div>

        <button
          onClick={() => alert('New Package Template Builder')}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Create Package</span>
        </button>
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((pkg) => (
          <div
            key={pkg.id}
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span className="font-semibold text-emerald-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {pkg.destination}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {pkg.duration}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{pkg.name}</h3>

              <div className="mb-4">
                <span className="text-[10px] uppercase font-bold text-slate-400">Baseline Cost: </span>
                <span className="text-sm font-black text-white font-mono">{formatINR(pkg.baseCost)}</span>
                <span className="text-xs text-slate-500"> (excl. markup & tax)</span>
              </div>

              {/* Inclusions */}
              <div className="space-y-1.5 mb-4">
                <div className="text-[10px] uppercase font-bold text-emerald-400">Inclusions</div>
                {pkg.inclusions.map((inc, i) => (
                  <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>

              {/* Exclusions */}
              <div className="space-y-1.5 mb-4">
                <div className="text-[10px] uppercase font-bold text-rose-400">Exclusions</div>
                {pkg.exclusions.map((exc, i) => (
                  <div key={i} className="text-xs text-slate-400 flex items-start gap-2">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                {pkg.category}
              </span>

              <Link
                href={`/costing?packageId=${pkg.id}&destination=${encodeURIComponent(pkg.destination)}`}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition flex items-center gap-1.5"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Build Quotation</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
