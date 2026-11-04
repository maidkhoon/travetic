'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import {
  CreditCard,
  Plus,
  Search,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Receipt,
  Download,
  X,
} from 'lucide-react';
import { PAYMENT_METHODS, formatINR } from '@travetic/shared';

interface PaymentTransaction {
  id: string;
  reference: string;
  customer: string;
  bookingRef: string;
  amount: number;
  method: string;
  date: string;
  type: 'Customer Advance' | 'Balance Settlement' | 'Supplier Payout';
  status: 'Completed' | 'Pending';
}

const initialTransactions: PaymentTransaction[] = [
  {
    id: 'pay-1',
    reference: 'UPI/6312890123/HDFC',
    customer: 'Vikram Malhotra',
    bookingRef: 'TRV-2026-MAN-101',
    amount: 20000,
    method: 'UPI (Google Pay)',
    date: 'Today, 11:30 AM',
    type: 'Customer Advance',
    status: 'Completed',
  },
  {
    id: 'pay-2',
    reference: 'NEFT/PUNB88291039',
    customer: 'Rohan Mehra',
    bookingRef: 'TRV-2026-SPI-102',
    amount: 50000,
    method: 'Bank Transfer (NEFT)',
    date: 'Yesterday',
    type: 'Customer Advance',
    status: 'Completed',
  },
  {
    id: 'pay-3',
    reference: 'UPI/9816000213/ICICI',
    customer: 'Suresh Taxi Union',
    bookingRef: 'TRV-2026-MAN-101',
    amount: 8000,
    method: 'UPI',
    date: 'Yesterday',
    type: 'Supplier Payout',
    status: 'Completed',
  },
  {
    id: 'pay-4',
    reference: 'IMPS/99210291923',
    customer: 'Amanpreet Singh',
    bookingRef: 'TRV-2026-SHM-103',
    amount: 42000,
    method: 'Bank Transfer (IMPS)',
    date: '02 Nov 2026',
    type: 'Balance Settlement',
    status: 'Completed',
  },
];

export default function FinancePage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [showModal, setShowModal] = useState(false);

  // New Payment Form
  const [customerName, setCustomerName] = useState('');
  const [bookingRef, setBookingRef] = useState('TRV-2026-MAN-101');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('upi');
  const [reference, setReference] = useState('');

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const newTx: PaymentTransaction = {
      id: `pay-${Date.now()}`,
      reference: reference || 'UPI/MANUAL/REF',
      customer: customerName,
      bookingRef,
      amount: parseFloat(amount) || 0,
      method: method.toUpperCase(),
      date: 'Just now',
      type: 'Customer Advance',
      status: 'Completed',
    };
    setTransactions([newTx, ...transactions]);
    setShowModal(false);
    setCustomerName('');
    setAmount('');
    setReference('');
  };

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Finance & Payment Tracking</h1>
          <p className="text-xs text-slate-400 mt-1">
            Track customer receipts, pending balances, and vendor payouts in Indian Rupees (INR).
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Record Payment Receipt</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Total Collected (This Month)</div>
          <div className="mt-2 text-3xl font-black text-emerald-400">₹6,84,500</div>
          <p className="text-xs text-slate-500 mt-1">From 18 confirmed bookings</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Outstanding Balances Due</div>
          <div className="mt-2 text-3xl font-black text-amber-400">₹1,42,000</div>
          <p className="text-xs text-slate-500 mt-1">Due before guest departure</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase">Vendor Payouts Disbursed</div>
          <div className="mt-2 text-3xl font-black text-sky-400">₹4,22,000</div>
          <p className="text-xs text-slate-500 mt-1">Hotels, homestays, and taxi operators</p>
        </div>
      </div>

      {/* Payment Records Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Transaction Records</h3>
          <button
            onClick={() => alert('Downloading GST tax invoice ledger.')}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Statement</span>
          </button>
        </div>

        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="p-4">Transaction / UTR #</th>
              <th className="p-4">Customer / Vendor</th>
              <th className="p-4">Booking Ref</th>
              <th className="p-4">Payment Method</th>
              <th className="p-4">Type</th>
              <th className="p-4">Amount (INR)</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-800/40 transition">
                <td className="p-4 font-mono font-bold text-slate-300">{tx.reference}</td>
                <td className="p-4 font-bold text-white">{tx.customer}</td>
                <td className="p-4 font-mono text-emerald-400">{tx.bookingRef}</td>
                <td className="p-4 text-slate-300">{tx.method}</td>
                <td className="p-4">
                  <span className="text-[11px] font-semibold text-slate-300">{tx.type}</span>
                </td>
                <td className="p-4 font-mono font-bold text-white">{formatINR(tx.amount)}</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Record Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Record Customer Payment</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordPayment} className="mt-4 space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Vikram Malhotra"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Booking Reference</label>
                  <input
                    type="text"
                    required
                    value={bookingRef}
                    onChange={(e) => setBookingRef(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="25000"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Payment Method</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">UPI Ref / Bank UTR #</label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="UPI/1234567890/..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition shadow-lg shadow-emerald-500/20"
                >
                  Record Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
