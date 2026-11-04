'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import {
  Users,
  Plus,
  Search,
  Filter,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import { LEAD_STAGES, HIMACHAL_DESTINATIONS, formatINR } from '@travetic/shared';

interface LeadItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  title: string;
  destination: string;
  duration: number;
  pax: number;
  budget: number;
  stage: 'new' | 'contacted' | 'qualified' | 'quoted' | 'won' | 'lost';
  created: string;
}

const initialLeads: LeadItem[] = [
  {
    id: 'lead-1',
    name: 'Vikram Malhotra',
    phone: '+91 98111 22334',
    email: 'vikram.m@gmail.com',
    title: 'Manali Honeymoon with Solang & Sissu',
    destination: 'Manali & Solang Valley',
    duration: 5,
    pax: 2,
    budget: 45000,
    stage: 'quoted',
    created: '2 hours ago',
  },
  {
    id: 'lead-2',
    name: 'Pooja Aggarwal',
    phone: '+91 98765 43210',
    email: 'pooja.agg@yahoo.com',
    title: 'Karsog Valley Offbeat Family Retreat',
    destination: 'Karsog Valley',
    duration: 4,
    pax: 4,
    budget: 38000,
    stage: 'contacted',
    created: 'Yesterday',
  },
  {
    id: 'lead-3',
    name: 'Rohan Mehra',
    phone: '+91 99887 76655',
    email: 'rohan.mehra@outlook.com',
    title: 'Spiti Valley 4x4 Expedition & Chandratal',
    destination: 'Spiti Valley',
    duration: 7,
    pax: 6,
    budget: 160000,
    stage: 'qualified',
    created: '2 days ago',
  },
  {
    id: 'lead-4',
    name: 'Dr. Sameer Kapoor',
    phone: '+91 94180 12345',
    email: 'sameer.k@apollo.org',
    title: 'Shimla & Kufri Weekend Luxury Tour',
    destination: 'Shimla & Kufri',
    duration: 3,
    pax: 2,
    budget: 55000,
    stage: 'new',
    created: '30 mins ago',
  },
  {
    id: 'lead-5',
    name: 'Amanpreet Singh',
    phone: '+91 98150 99881',
    email: 'aman.singh@gmail.com',
    title: 'Dharamshala & McLeod Ganj Spiritual Tour',
    destination: 'Dharamshala & McLeod Ganj',
    duration: 4,
    pax: 3,
    budget: 42000,
    stage: 'won',
    created: '3 days ago',
  },
];

export default function CRMPage() {
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [activeTab, setActiveTab] = useState<'board' | 'list'>('board');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Lead Form State
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newDestination, setNewDestination] = useState<string>(HIMACHAL_DESTINATIONS[0]);
  const [newBudget, setNewBudget] = useState('50000');
  const [newPax, setNewPax] = useState('2');
  const [newDuration, setNewDuration] = useState('4');

  const filteredLeads = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    const newLeadItem: LeadItem = {
      id: `lead-${Date.now()}`,
      name: newName,
      phone: newPhone,
      email: newEmail,
      title: `${newDestination} Tour (${newDuration}D)`,
      destination: newDestination,
      duration: parseInt(newDuration) || 3,
      pax: parseInt(newPax) || 2,
      budget: parseFloat(newBudget) || 30000,
      stage: 'new',
      created: 'Just now',
    };

    setLeads([newLeadItem, ...leads]);
    setShowCreateModal(false);
    setNewName('');
    setNewPhone('');
    setNewEmail('');
  };

  const updateStage = (leadId: string, newStage: LeadItem['stage']) => {
    setLeads(leads.map((l) => (l.id === leadId ? { ...l, stage: newStage } : l)));
  };

  return (
    <AppShell>
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">CRM & Lead Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Capture enquiries, nurture prospects, and convert leads into confirmed bookings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 p-1">
            <button
              onClick={() => setActiveTab('board')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'board' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Pipeline Board
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'list' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Table View
            </button>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Lead</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter leads by customer name, destination, circuit..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>Total: <strong className="text-white">{filteredLeads.length} Leads</strong></span>
        </div>
      </div>

      {/* Kanban Board View */}
      {activeTab === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
          {LEAD_STAGES.map((st) => {
            const stageLeads = filteredLeads.filter((l) => l.stage === st.value);
            return (
              <div key={st.value} className="bg-slate-900/60 rounded-2xl border border-slate-800 p-3 min-w-[260px]">
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white uppercase">{st.label}</span>
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-300 flex items-center justify-center">
                      {stageLeads.length}
                    </span>
                  </div>
                </div>

                {/* Stage Cards */}
                <div className="space-y-3">
                  {stageLeads.length === 0 ? (
                    <div className="py-8 text-center text-[11px] text-slate-600 italic">No leads in this stage</div>
                  ) : (
                    stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition shadow-sm space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-white leading-snug">{lead.name}</h4>
                          <span className="text-[10px] text-slate-500 shrink-0">{lead.created}</span>
                        </div>

                        <div className="text-[11px] font-medium text-emerald-400 line-clamp-1">
                          {lead.title}
                        </div>

                        <div className="text-[11px] text-slate-400 flex items-center gap-2">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          <span className="truncate">{lead.destination}</span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                          <span className="font-bold text-white">{formatINR(lead.budget, false)}</span>
                          <span className="text-[10px] text-slate-400">{lead.duration}D / {lead.pax} Pax</span>
                        </div>

                        {/* Stage Mover Selector */}
                        <div className="pt-1 flex items-center justify-between gap-1">
                          <select
                            value={lead.stage}
                            onChange={(e) => updateStage(lead.id, e.target.value as any)}
                            className="w-full text-[10px] py-1 px-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 focus:outline-none"
                          >
                            {LEAD_STAGES.map((s) => (
                              <option key={s.value} value={s.value}>
                                Move to: {s.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="pt-1 flex items-center gap-2">
                          <Link
                            href={`/itineraries?leadId=${lead.id}&destination=${encodeURIComponent(lead.destination)}`}
                            className="w-full py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center gap-1 transition"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>AI Itinerary</span>
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table List View */
        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Trip Destination</th>
                <th className="p-4">Duration & Pax</th>
                <th className="p-4">Budget</th>
                <th className="p-4">Stage</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-4">
                    <div className="font-bold text-white">{lead.name}</div>
                    <div className="text-[11px] text-slate-400">{lead.phone}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-slate-200">{lead.title}</div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      {lead.destination}
                    </div>
                  </td>
                  <td className="p-4 text-slate-300">
                    {lead.duration} Days • {lead.pax} Adults
                  </td>
                  <td className="p-4 font-bold text-emerald-400">
                    {formatINR(lead.budget, false)}
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-slate-800 text-slate-200 border border-slate-700">
                      {lead.stage}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link
                      href={`/itineraries?leadId=${lead.id}&destination=${encodeURIComponent(lead.destination)}`}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Plan
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal: Create New Lead */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create New Travel Lead</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Customer Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+91 98160 00000"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="customer@gmail.com"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Himachal Destination / Circuit</label>
                <select
                  value={newDestination}
                  onChange={(e) => setNewDestination(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {HIMACHAL_DESTINATIONS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Duration (Days)</label>
                  <input
                    type="number"
                    min="1"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Adults Count</label>
                  <input
                    type="number"
                    min="1"
                    value={newPax}
                    onChange={(e) => setNewPax(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Budget (₹)</label>
                  <input
                    type="number"
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition shadow-lg shadow-emerald-500/20"
                >
                  Save & Ingest Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
