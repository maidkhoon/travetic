'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import {
  CalendarCheck,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  DollarSign,
  AlertCircle,
  Plus,
} from 'lucide-react';
import { BOOKING_STATUSES, formatINR } from '@travetic/shared';

interface BookingItem {
  id: string;
  reference: string;
  customer: string;
  phone: string;
  destination: string;
  startDate: string;
  endDate: string;
  pax: number;
  totalAmount: number;
  paidAmount: number;
  status: 'draft' | 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  supplierAssigned: string;
}

const initialBookings: BookingItem[] = [
  {
    id: 'b-1',
    reference: 'TRV-2026-MAN-101',
    customer: 'Vikram Malhotra',
    phone: '+91 98111 22334',
    destination: 'Manali & Solang Valley (5D)',
    startDate: '12 Nov 2026',
    endDate: '16 Nov 2026',
    pax: 2,
    totalAmount: 50799,
    paidAmount: 20000,
    status: 'confirmed',
    supplierAssigned: 'Apple Country Resort + Suresh Taxi (Innova)',
  },
  {
    id: 'b-2',
    reference: 'TRV-2026-SPI-102',
    customer: 'Rohan Mehra',
    phone: '+91 99887 76655',
    destination: 'Spiti 4x4 Expedition (7D)',
    startDate: '20 Nov 2026',
    endDate: '27 Nov 2026',
    pax: 6,
    totalAmount: 163800,
    paidAmount: 50000,
    status: 'pending',
    supplierAssigned: 'Kaza Homestays + Tenzin 4x4 Thar',
  },
  {
    id: 'b-3',
    reference: 'TRV-2026-SHM-103',
    customer: 'Amanpreet Singh',
    phone: '+91 98150 99881',
    destination: 'Dharamshala Spiritual Retreat (4D)',
    startDate: '05 Nov 2026',
    endDate: '08 Nov 2026',
    pax: 3,
    totalAmount: 42000,
    paidAmount: 42000,
    status: 'in_progress',
    supplierAssigned: 'Norling Guest House + Kangra Cabs',
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = bookings.filter(
    (b) =>
      b.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateBookingStatus = (id: string, newStatus: BookingItem['status']) => {
    setBookings(
      bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Booking Management & Operations</h1>
          <p className="text-xs text-slate-400 mt-1">
            Oversee confirmed departures, driver allocations, hotel vouchers, and pending balances.
          </p>
        </div>

        <Link
          href="/costing"
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Booking</span>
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
            placeholder="Search booking reference, customer name..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Bookings Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Reference #</th>
              <th className="p-4">Customer & Travellers</th>
              <th className="p-4">Travel Dates</th>
              <th className="p-4">Assigned Suppliers</th>
              <th className="p-4">Financial Status</th>
              <th className="p-4">Booking Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {filtered.map((b) => {
              const balance = b.totalAmount - b.paidAmount;
              return (
                <tr key={b.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-4 font-mono font-bold text-emerald-400">{b.reference}</td>
                  <td className="p-4">
                    <div className="font-bold text-white">{b.customer}</div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{b.phone}</span>
                      <span>•</span>
                      <span>{b.pax} Travellers</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-300">
                    <div>{b.startDate} — {b.endDate}</div>
                    <div className="text-[11px] text-slate-500">{b.destination}</div>
                  </td>
                  <td className="p-4 text-slate-300">
                    <span className="text-[11px] text-sky-400">{b.supplierAssigned}</span>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-white font-mono">{formatINR(b.totalAmount)}</div>
                    <div className="text-[11px] mt-0.5">
                      {balance > 0 ? (
                        <span className="text-amber-400 font-semibold">
                          Due: {formatINR(balance, false)}
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-semibold">Fully Paid</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <select
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value as any)}
                      className="text-[11px] font-semibold py-1 px-2.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none"
                    >
                      {BOOKING_STATUSES.map((st) => (
                        <option key={st.value} value={st.value}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
