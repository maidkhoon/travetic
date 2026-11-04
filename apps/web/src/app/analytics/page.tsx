'use client';

import { AppShell } from '@/components/layout/AppShell';
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  MapPin,
  Calendar,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Agency Analytics & Performance</h1>
          <p className="text-xs text-slate-400 mt-1">
            Data insights on booking conversion, revenue yield, and regional destination demand.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select className="bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-2 focus:outline-none">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>Year to Date (FY 2026-27)</option>
          </select>
        </div>
      </div>

      {/* Highlights Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Total Enquiries</span>
          <div className="text-3xl font-black text-white mt-2">142</div>
          <p className="text-xs text-emerald-400 font-semibold mt-1 flex items-center">
            +18% from last month <ArrowUpRight className="w-3.5 h-3.5" />
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Conversion Rate</span>
          <div className="text-3xl font-black text-white mt-2">34.2%</div>
          <p className="text-xs text-emerald-400 font-semibold mt-1 flex items-center">
            +4.2% increase <ArrowUpRight className="w-3.5 h-3.5" />
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Total Gross Bookings</span>
          <div className="text-3xl font-black text-white mt-2">₹18,45,000</div>
          <p className="text-xs text-slate-500 mt-1">48 Total departures</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Net Agency Gross Profit</span>
          <div className="text-3xl font-black text-emerald-400 mt-2">₹3,92,400</div>
          <p className="text-xs text-slate-400 mt-1">Average 21.2% profit margin</p>
        </div>
      </div>

      {/* Destination Performance & Lead Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Destinations */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
            Top Performing Himachal Circuits
          </h3>

          <div className="space-y-4">
            {[
              { name: 'Manali & Solang Valley', bookings: 22, share: '46%', revenue: '₹9,80,000' },
              { name: 'Spiti Valley 4x4 Circuit', bookings: 8, share: '24%', revenue: '₹5,10,000' },
              { name: 'Shimla & Kufri Luxury', bookings: 11, share: '18%', revenue: '₹2,64,000' },
              { name: 'Karsog Valley Offbeat', bookings: 5, share: '8%', revenue: '₹1,40,000' },
              { name: 'Dharamshala & McLeod Ganj', bookings: 4, share: '4%', revenue: '₹95,000' },
            ].map((dest) => (
              <div key={dest.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{dest.name}</span>
                  <span className="text-slate-400 font-mono">{dest.revenue} ({dest.bookings} Bookings)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                    style={{ width: dest.share }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Source Breakdown */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
            Lead Ingestion Channels
          </h3>

          <div className="space-y-4">
            {[
              { source: 'Direct Website Enquiries', count: 58, percentage: '41%' },
              { source: 'WhatsApp Inbound & Social Media', count: 44, percentage: '31%' },
              { source: 'Local Hotel & Taxi Referrals', count: 26, percentage: '18%' },
              { source: 'Repeat Customers / Word of Mouth', count: 14, percentage: '10%' },
            ].map((src) => (
              <div key={src.source} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{src.source}</div>
                  <div className="text-[11px] text-slate-500">{src.count} Enquiries captured</div>
                </div>
                <span className="text-sm font-black text-emerald-400 font-mono">{src.percentage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
