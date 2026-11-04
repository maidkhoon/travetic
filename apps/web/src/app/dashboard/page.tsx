'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import {
  Users,
  CalendarCheck,
  TrendingUp,
  DollarSign,
  AlertCircle,
  Clock,
  Sparkles,
  ArrowUpRight,
  Plus,
  CheckCircle2,
  FileCheck2,
  MapPin,
  ChevronRight,
} from 'lucide-react';

export default function DashboardPage() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Call Vikram Malhotra regarding Manali 5D Volvo package quotation', due: 'Today, 2:30 PM', lead: 'Manali Honeymoon', done: false },
    { id: 2, title: 'Confirm taxi driver allocation for Sharma family (Chandigarh pickup)', due: 'Tomorrow, 9:00 AM', lead: 'Shimla-Kullu Tour', done: false },
    { id: 3, title: 'Collect balance ₹28,000 for Spiti 4x4 expedition before departure', due: 'In 2 days', lead: 'Spiti Circuit', done: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <AppShell>
      {/* Header with Title and Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Agency Operations Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time business performance for <span className="text-emerald-400 font-semibold">Himalayan Crest Adventures</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/itineraries"
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Itinerary</span>
          </Link>
          <Link
            href="/crm"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            <span>New Lead</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Leads</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">28</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center">
              +14% <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">8 quoted, 5 ready to close</p>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Conversion Rate</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">34.2%</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center">
              +4.8% <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Above industry avg (22%)</p>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Monthly Revenue</span>
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">₹6,84,500</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Gross margin avg: 21.8%</p>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Outstanding Dues</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-400">₹1,42,000</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">From 6 upcoming check-ins</p>
        </div>
      </div>

      {/* Main Grid: Pipeline & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lead Stages Pipeline Bar */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Lead Conversion Funnel</h2>
              <p className="text-xs text-slate-400">Current active customer enquiries by stage</p>
            </div>
            <Link href="/crm" className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
              View CRM Pipeline <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-5 gap-2 pt-2">
            {[
              { stage: 'New', count: 12, value: '₹3.2L', color: 'bg-blue-500/10 border-blue-500/30 text-blue-400' },
              { stage: 'Contacted', count: 8, value: '₹2.4L', color: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' },
              { stage: 'Qualified', count: 6, value: '₹1.9L', color: 'bg-purple-500/10 border-purple-500/30 text-purple-400' },
              { stage: 'Quoted', count: 5, value: '₹1.8L', color: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' },
              { stage: 'Won', count: 9, value: '₹4.5L', color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
            ].map((st) => (
              <div key={st.stage} className={`p-3 rounded-xl border text-center ${st.color}`}>
                <div className="text-[11px] font-bold uppercase">{st.stage}</div>
                <div className="text-xl font-black text-white my-1">{st.count}</div>
                <div className="text-[10px] opacity-80">{st.value}</div>
              </div>
            ))}
          </div>

          {/* Live Inbound Marketplace Leads */}
          <div className="mt-6 border-t border-slate-800 pt-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Live Marketplace Enquiries (Inbound from Travetic Explore)</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                AI Matched for Your Agency
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Rajesh Sharma', dest: 'Manali & Solang Valley (4D)', pax: '2 Adults', budget: '₹45,000', pref: 'Innova + 3-Star Deluxe', time: '10 mins ago' },
                { name: 'Meenakshi Sundaram', dest: 'Spiti Complete 4x4 Circuit (7D)', pax: '4 Adults', budget: '₹1,20,000', pref: '4x4 Thar + Homestays', time: '35 mins ago' },
                { name: 'Pankaj Verma', dest: 'Karsog Valley Apple Orchard (3D)', pax: '2 Adults', budget: '₹28,000', pref: 'Sedan + Wooden Cottage', time: '1 hour ago' },
              ].map((item) => (
                <div key={item.name} className="p-3.5 rounded-xl bg-slate-950 border border-emerald-500/30 hover:border-emerald-500/60 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{item.name}</span>
                      <span className="text-[10px] text-slate-500">• {item.time}</span>
                    </div>
                    <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">{item.dest}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {item.pax} • Pref: {item.pref}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <div className="text-right">
                      <div className="text-[10px] uppercase font-bold text-slate-500">Budget</div>
                      <div className="text-xs font-bold text-white font-mono">{item.budget}</div>
                    </div>
                    <Link
                      href={`/costing?customer=${encodeURIComponent(item.name)}&destination=${encodeURIComponent(item.dest)}`}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition shadow-sm shadow-emerald-500/20"
                    >
                      Submit Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Follow-up Tasks */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">Follow-up Tasks</h2>
                <p className="text-xs text-slate-400">Don't miss customer commitments</p>
              </div>
              <span className="p-1 px-2 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                {tasks.filter(t => !t.done).length} Pending
              </span>
            </div>

            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                    task.done
                      ? 'bg-slate-950/40 border-slate-800 opacity-50'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="mt-0.5">
                    <CheckCircle2
                      className={`w-4 h-4 ${task.done ? 'text-emerald-500' : 'text-slate-600'}`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className={`text-xs font-semibold ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {task.title}
                    </div>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>{task.due}</span>
                      <span>•</span>
                      <span className="text-emerald-400">{task.lead}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <Link
              href="/itineraries"
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ask AI Business Assistant</span>
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
