'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import {
  UserCheck,
  Plus,
  Search,
  Phone,
  Mail,
  MapPin,
  CalendarCheck,
  DollarSign,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { formatINR } from '@travetic/shared';

const initialCustomers = [
  {
    id: 'cust-1',
    name: 'Vikram Malhotra',
    phone: '+91 98111 22334',
    email: 'vikram.m@gmail.com',
    city: 'New Delhi',
    totalTrips: 1,
    lifetimeValue: 50799,
    notes: 'Honeymoon couple. Preferred 4-Star luxury hotel in Old Manali with balcony view.',
    lastActive: 'Today',
  },
  {
    id: 'cust-2',
    name: 'Pooja Aggarwal',
    phone: '+91 98765 43210',
    email: 'pooja.agg@yahoo.com',
    city: 'Chandigarh',
    totalTrips: 2,
    lifetimeValue: 88000,
    notes: 'Regular family traveler. Prefers serene homestays and authentic Himachali cuisine.',
    lastActive: 'Yesterday',
  },
  {
    id: 'cust-3',
    name: 'Rohan Mehra',
    phone: '+91 99887 76655',
    email: 'rohan.mehra@outlook.com',
    city: 'Bengaluru',
    totalTrips: 1,
    lifetimeValue: 163800,
    notes: 'Adventure enthusiast group looking for high passes and 4x4 offroad expedition.',
    lastActive: '2 days ago',
  },
  {
    id: 'cust-4',
    name: 'Dr. Sameer Kapoor',
    phone: '+91 94180 12345',
    email: 'sameer.k@apollo.org',
    city: 'Ludhiana',
    totalTrips: 3,
    lifetimeValue: 125000,
    notes: 'Senior doctor family. Prefers relaxed sightseeing and comfortable chauffeurs.',
    lastActive: '30 mins ago',
  },
];

export default function CustomersPage() {
  const [customers] = useState(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Customer Directory & History</h1>
          <p className="text-xs text-slate-400 mt-1">
            Complete database of traveler contacts, past trip itineraries, and lifetime commercial value.
          </p>
        </div>

        <Link
          href="/crm"
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Customer Profile</span>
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
            placeholder="Search customer name, phone number, city..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Customer Name</th>
              <th className="p-4">Contact Details</th>
              <th className="p-4">Location</th>
              <th className="p-4">Trips Completed</th>
              <th className="p-4">Lifetime Value</th>
              <th className="p-4">Traveler Notes</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-800/40 transition">
                <td className="p-4">
                  <div className="font-bold text-white text-sm">{c.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Active {c.lastActive}</div>
                </td>
                <td className="p-4 text-slate-300">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Phone className="w-3 h-3 text-emerald-400" />
                    <span>{c.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                    <Mail className="w-3 h-3 text-slate-500" />
                    <span>{c.email}</span>
                  </div>
                </td>
                <td className="p-4 text-slate-300">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{c.city}</span>
                  </div>
                </td>
                <td className="p-4 text-slate-200 font-semibold">
                  {c.totalTrips} {c.totalTrips === 1 ? 'Trip' : 'Trips'}
                </td>
                <td className="p-4 font-bold text-emerald-400 font-mono">
                  {formatINR(c.lifetimeValue, false)}
                </td>
                <td className="p-4 text-slate-400 max-w-xs truncate">
                  {c.notes}
                </td>
                <td className="p-4 text-right">
                  <Link
                    href={`/itineraries?customer=${encodeURIComponent(c.name)}`}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    Plan Trip
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
