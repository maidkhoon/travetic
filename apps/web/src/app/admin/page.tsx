'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import {
  ShieldAlert,
  Building,
  Users,
  Activity,
  Cpu,
  Database,
  CheckCircle2,
  AlertTriangle,
  Server,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

const platformAgencies = [
  {
    id: 'org-1',
    name: 'Himalayan Crest Adventures',
    city: 'Manali',
    plan: 'Growth (₹2,499)',
    members: 3,
    aiGenerations: 82,
    status: 'Active',
    joined: '01 Nov 2026',
  },
  {
    id: 'org-2',
    name: 'Spiti Nomads Expedition',
    city: 'Kaza',
    plan: 'Professional (₹4,999)',
    members: 7,
    aiGenerations: 245,
    status: 'Active',
    joined: '24 Oct 2026',
  },
  {
    id: 'org-3',
    name: 'Shimla Pines Holidays',
    city: 'Shimla',
    plan: 'Starter (₹999)',
    members: 2,
    aiGenerations: 34,
    status: 'Active',
    joined: '03 Nov 2026',
  },
  {
    id: 'org-4',
    name: 'Dharamshala Mountain Trails',
    city: 'Dharamshala',
    plan: 'Growth (₹2,499)',
    members: 4,
    aiGenerations: 110,
    status: 'Active',
    joined: '15 Oct 2026',
  },
];

export default function SuperAdminPage() {
  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold mb-2">
            <ShieldAlert className="w-3.5 h-3.5" /> Platform Super Admin Mode
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Travetic Platform Administration</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Cross-tenant system health, AI infrastructure metering, and agency lifecycle monitoring.
          </p>
        </div>
      </div>

      {/* Platform KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Total Active Agencies</span>
          <div className="text-3xl font-black text-white mt-2">4 Agencies</div>
          <p className="text-xs text-emerald-400 font-semibold mt-1">Himachal Phase 1 Launch</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">Platform MRR</span>
          <div className="text-3xl font-black text-emerald-400 mt-2">₹10,996</div>
          <p className="text-xs text-slate-400 mt-1">Monthly Recurring Revenue</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">AI Generations (MTD)</span>
          <div className="text-3xl font-black text-sky-400 mt-2">471 Runs</div>
          <p className="text-xs text-slate-400 mt-1">Avg response time: 2.4s</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase">RLS Security Status</span>
          <div className="text-3xl font-black text-emerald-400 mt-2 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <span>100% OK</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">0 cross-tenant leaks</p>
        </div>
      </div>

      {/* Agencies Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Registered Travel Agencies</h3>
        </div>

        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Agency Name</th>
              <th className="p-4">Base City</th>
              <th className="p-4">Active Plan</th>
              <th className="p-4">Seats</th>
              <th className="p-4">AI Invocations</th>
              <th className="p-4">Tenant Status</th>
              <th className="p-4">Joined Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {platformAgencies.map((agency) => (
              <tr key={agency.id} className="hover:bg-slate-800/40 transition">
                <td className="p-4 font-bold text-white">{agency.name}</td>
                <td className="p-4 text-slate-300">{agency.city}</td>
                <td className="p-4 text-emerald-400 font-semibold">{agency.plan}</td>
                <td className="p-4 text-slate-300">{agency.members} Users</td>
                <td className="p-4 text-sky-400 font-mono font-bold">{agency.aiGenerations}</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {agency.status}
                  </span>
                </td>
                <td className="p-4 text-slate-400">{agency.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
