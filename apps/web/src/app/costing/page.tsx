'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import {
  Calculator,
  Plus,
  Trash2,
  FileCheck2,
  Share2,
  Download,
  CheckCircle2,
  Percent,
  DollarSign,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import { calculatePackageCosting, formatINR, CostComponent } from '@travetic/shared';

interface LineItem extends CostComponent {
  id: string;
}

export default function CostingPage() {
  const router = useRouter();

  // Quotation Metadata
  const [customerName, setCustomerName] = useState('Vikram Malhotra');
  const [quotationNumber, setQuotationNumber] = useState('QT-2026-MAN-001');
  const [validDays, setValidDays] = useState('15');

  // Dynamic Cost Items
  const [items, setItems] = useState<LineItem[]>([
    {
      id: '1',
      category: 'Accommodation',
      description: 'Manali 3-Star Deluxe (Apple Country) - 3 Nights / 1 Room',
      unitCost: '4500.00',
      quantity: 3,
    },
    {
      id: '2',
      category: 'Transportation',
      description: 'Chandigarh to Manali & Solang Valley Roundtrip (Innova Crysta)',
      unitCost: '22000.00',
      quantity: 1,
    },
    {
      id: '3',
      category: 'Activities',
      description: 'Solang Valley Adventure Passes & Rohtang Road Green Cess',
      unitCost: '3500.00',
      quantity: 1,
    },
    {
      id: '4',
      category: 'Guide',
      description: 'Certified Local Mountain Guide for Old Manali & Sissu',
      unitCost: '1500.00',
      quantity: 2,
    },
  ]);

  // Pricing Modifiers
  const [markupType, setMarkupType] = useState<'percentage' | 'fixed'>('percentage');
  const [markupValue, setMarkupValue] = useState<string>('18'); // 18%
  const [discountAmount, setDiscountAmount] = useState<string>('1000');
  const [taxPercentage, setTaxPercentage] = useState<string>('5'); // 5% GST

  // Compute Decimal-Safe Costing
  const calculation = useMemo(() => {
    return calculatePackageCosting({
      components: items,
      markupType,
      markupValue: markupValue || '0',
      discountAmount: discountAmount || '0',
      taxPercentage: taxPercentage || '0',
    });
  }, [items, markupType, markupValue, discountAmount, taxPercentage]);

  const addItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      category: 'Other',
      description: 'Additional Tour Service',
      unitCost: '1000.00',
      quantity: 1,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof CostComponent, value: any) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const handleConvertToBooking = () => {
    router.push(
      `/bookings?customer=${encodeURIComponent(customerName)}&total=${calculation.sellingPrice}`
    );
  };

  return (
    <AppShell>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Decimal-Safe Costing & Quotation Engine</h1>
          <p className="text-xs text-slate-400 mt-1">
            Build bulletproof pricing with automated Indian GST calculation and target profit margins.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => alert(`Proposal Link Generated!\nhttps://travetic.com/proposal/${quotationNumber}`)}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Share2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Share Proposal Link</span>
          </button>

          <button
            onClick={() => alert('PDF Quotation successfully compiled with agency branding.')}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Export PDF</span>
          </button>

          <button
            onClick={handleConvertToBooking}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition active:scale-95"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Convert to Confirmed Booking</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Line Items Table & Cost Configuration */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="grid grid-cols-2 gap-4 w-full sm:w-auto">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase">Customer</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-transparent border-b border-slate-700 text-sm font-bold text-white focus:outline-none focus:border-emerald-500 py-1"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase">Quotation #</label>
                  <input
                    type="text"
                    value={quotationNumber}
                    onChange={(e) => setQuotationNumber(e.target.value)}
                    className="bg-transparent border-b border-slate-700 text-sm font-mono text-emerald-400 focus:outline-none focus:border-emerald-500 py-1"
                  />
                </div>
              </div>

              <button
                onClick={addItem}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Item</span>
              </button>
            </div>

            {/* Cost Items Table */}
            <div className="space-y-3">
              {items.map((item, idx) => {
                const subtotal = (parseFloat(item.unitCost.toString()) || 0) * (item.quantity || 1);
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row items-center gap-3"
                  >
                    <div className="w-full sm:w-32 shrink-0">
                      <select
                        value={item.category}
                        onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-lg py-1.5 px-2 focus:outline-none"
                      >
                        <option value="Accommodation">Accommodation</option>
                        <option value="Transportation">Transport</option>
                        <option value="Activities">Activities</option>
                        <option value="Guide">Guide</option>
                        <option value="Meals">Meals</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="flex-1 w-full">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                        placeholder="Service description"
                        className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg py-1.5 px-3 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="w-24 shrink-0">
                      <input
                        type="number"
                        value={item.unitCost.toString()}
                        onChange={(e) => updateItem(item.id, 'unitCost', e.target.value)}
                        placeholder="Rate (₹)"
                        className="w-full bg-slate-900 border border-slate-700 text-xs text-right text-white rounded-lg py-1.5 px-2 focus:outline-none"
                      />
                    </div>

                    <div className="w-16 shrink-0">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                        className="w-full bg-slate-900 border border-slate-700 text-xs text-center text-white rounded-lg py-1.5 px-1 focus:outline-none"
                      />
                    </div>

                    <div className="w-24 text-right text-xs font-bold text-slate-200 shrink-0">
                      {formatINR(subtotal, false)}
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Financial Margin & Tax Breakdown */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider pb-3 border-b border-slate-800">
              Commercial Markup & Taxes
            </h3>

            {/* Markup Controls */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Target Markup</label>
                <div className="flex items-center gap-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setMarkupType('percentage')}
                    className={`px-2 py-0.5 rounded ${
                      markupType === 'percentage' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-400'
                    }`}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    onClick={() => setMarkupType('fixed')}
                    className={`px-2 py-0.5 rounded ${
                      markupType === 'fixed' ? 'bg-emerald-500 text-white font-bold' : 'text-slate-400'
                    }`}
                  >
                    Fixed ₹
                  </button>
                </div>
              </div>
              <div className="relative">
                <input
                  type="number"
                  value={markupValue}
                  onChange={(e) => setMarkupValue(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <span className="absolute right-3 top-2 text-xs text-slate-400 font-semibold">
                  {markupType === 'percentage' ? '%' : 'INR'}
                </span>
              </div>
            </div>

            {/* Discount & Tax */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Discount (₹)</label>
                <input
                  type="number"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">GST Tax (%)</label>
                <input
                  type="number"
                  value={taxPercentage}
                  onChange={(e) => setTaxPercentage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Financial Summary Breakdown */}
            <div className="pt-4 border-t border-slate-800 space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Sum of Components (Total Base Cost):</span>
                <span className="font-mono text-white">{formatINR(calculation.totalCost)}</span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Agency Markup:</span>
                <span className="font-mono text-emerald-400">+{formatINR(calculation.markupAmount)}</span>
              </div>

              {parseFloat(calculation.discountAmount) > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Special Discount:</span>
                  <span className="font-mono text-rose-400">-{formatINR(calculation.discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-400">
                <span>GST Tax ({calculation.taxPercentage}%):</span>
                <span className="font-mono text-slate-300">{formatINR(calculation.taxAmount)}</span>
              </div>

              {/* Grand Total */}
              <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">Grand Selling Price:</span>
                <span className="text-xl font-black text-emerald-400 font-mono">
                  {formatINR(calculation.sellingPrice)}
                </span>
              </div>

              {/* Profit & Margin Highlights */}
              <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">
                <div className="flex justify-between items-center mb-1">
                  <span>Net Agency Profit:</span>
                  <strong className="text-white font-mono">{formatINR(calculation.netProfit)}</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span>Calculated Gross Margin:</span>
                  <strong className="text-white font-mono">{calculation.marginPercentage}%</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
