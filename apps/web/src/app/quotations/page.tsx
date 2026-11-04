'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import {
  FileCheck2,
  Plus,
  Search,
  ExternalLink,
  Download,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

const initialQuotations = [
  {
    id: 'qt-1',
    number: 'QT-2026-MAN-001',
    customer: 'Vikram Malhotra',
    destination: 'Manali & Solang Valley (5D)',
    cost: 41000,
    markup: 7380,
    total: 50799,
    status: 'sent',
    date: 'Today',
    validUntil: '19 Nov 2026',
  },
  {
    id: 'qt-2',
    number: 'QT-2026-SPI-004',
    customer: 'Rohan Mehra',
    destination: 'Spiti Valley 4x4 Expedition (7D)',
    cost: 130000,
    markup: 26000,
    total: 163800,
    status: 'accepted',
    date: 'Yesterday',
    validUntil: '18 Nov 2026',
  },
  {
    id: 'qt-3',
    number: 'QT-2026-SHM-008',
    customer: 'Dr. Sameer Kapoor',
    destination: 'Shimla & Kufri Weekend Luxury (3D)',
    cost: 32000,
    markup: 6400,
    total: 40320,
    status: 'draft',
    date: '3 Nov 2026',
    validUntil: '17 Nov 2026',
  },
];

export default function QuotationsPage() {
  const [quotations] = useState(initialQuotations);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = quotations.filter(
    (q) =>
      q.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Quotations & Proposals</h1>
          <p className="text-xs text-slate-400 mt-1">
            Track issued client proposals, view open status, and convert approved quotes into bookings.
          </p>
        </div>

        <Link
          href="/costing"
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Quotation</span>
        </Link>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search quotation number, customer name..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Quotation Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Quotation #</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Destination & Tour</th>
              <th className="p-4">Selling Price (incl. GST)</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filtered.map((quote) => (
              <tr key={quote.id} className="hover:bg-slate-800/40 transition">
                <td className="p-4 font-mono font-bold text-emerald-400">{quote.number}</td>
                <td className="p-4">
                  <div className="font-bold text-white">{quote.customer}</div>
                  <div className="text-[11px] text-slate-400">Valid till {quote.validUntil}</div>
                </td>
                <td className="p-4 font-medium text-slate-300">{quote.destination}</td>
                <td className="p-4 font-bold text-white font-mono">{formatINR(quote.total)}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      quote.status === 'accepted'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : quote.status === 'sent'
                        ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {quote.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => alert(`Opening proposal view: ${quote.number}`)}
                      title="Share proposal"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => alert(`Downloading PDF for ${quote.number}`)}
                      title="Download PDF"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href={`/bookings?customer=${encodeURIComponent(quote.customer)}&total=${quote.total}`}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <CalendarCheck className="w-3 h-3" />
                      Book
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
