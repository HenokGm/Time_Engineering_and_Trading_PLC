import React from 'react';
import Link from 'next/link';
import { 
  getProducts, 
  getCategories, 
  getInquiries, 
  getSettings, 
  getActivityLogs 
} from '@/lib/db';
import { formatCurrency, formatDate } from '@/lib/utils';
import { 
  Package, 
  FolderTree, 
  FileCheck, 
  AlertTriangle, 
  DollarSign, 
  Plus, 
  Sliders, 
  Layers, 
  ArrowRight, 
  Download, 
  ExternalLink, 
  Clock, 
  CheckCircle, 
  User 
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AdminDashboardPage() {
  const products = getProducts();
  const categories = getCategories();
  const inquiries = getInquiries();
  const settings = getSettings();
  const logs = getActivityLogs(8);

  const pendingInquiries = inquiries.filter(i => i.status === 'new' || i.status === 'reviewed');
  const lowStockProducts = products.filter(p => p.stock < 15);
  const totalInventoryValue = products.reduce((acc, p) => acc + (p.pricing.basePrice * p.stock), 0);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block mb-1">
            Industrial Operations Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            VoltPulse Executive Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time catalog inventory, quotation lead pipeline, and website configuration.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/products/new"
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </Link>
          <Link
            href="/admin/settings"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-colors flex items-center gap-1.5"
          >
            <Sliders className="w-4 h-4 text-sky-400" />
            <span>Theme & Branding</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Products KPI */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Electrical Catalog</span>
            <div className="text-2xl font-black text-white mt-1">{products.length} Products</div>
            <div className="text-[11px] text-sky-400 mt-0.5">Across {categories.length} categories</div>
          </div>
          <div className="p-3 bg-sky-500/10 text-sky-400 rounded-xl border border-sky-500/20">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Inquiries / RFQ KPI */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Active RFQs & Leads</span>
            <div className="text-2xl font-black text-white mt-1">{inquiries.length} Inquiries</div>
            <div className="text-[11px] text-amber-400 mt-0.5">{pendingInquiries.length} pending review</div>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
            <FileCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Low Stock KPI */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Low Stock Alerts</span>
            <div className="text-2xl font-black text-white mt-1">{lowStockProducts.length} Products</div>
            <div className="text-[11px] text-red-400 mt-0.5">&lt; 15 units in warehouse</div>
          </div>
          <div className="p-3 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Estimated Value KPI */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Inventory Value</span>
            <div className="text-2xl font-black text-white mt-1">{formatCurrency(totalInventoryValue)}</div>
            <div className="text-[11px] text-emerald-400 mt-0.5">Physical warehouse assets</div>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Row: Recent RFQs & Inquiries Table (8 cols) + Quick Actions & Audit (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: RFQs Table (8 cols) */}
        <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-base font-bold text-white">Recent RFQs & Technical Inquiries</h2>
              <p className="text-xs text-slate-400">Incoming commercial quotations and engineering requests</p>
            </div>
            <Link
              href="/admin/inquiries"
              className="text-xs text-sky-400 hover:underline font-semibold flex items-center gap-1"
            >
              <span>View All Inquiries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider">
                  <th className="py-2.5 px-3">Ref ID</th>
                  <th className="py-2.5 px-3">Customer & Company</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {inquiries.slice(0, 6).map((inq) => (
                  <tr key={inq.id} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-3 px-3 font-mono text-sky-400 font-semibold">{inq.id}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-200">{inq.customerName}</div>
                      <div className="text-[11px] text-slate-400">{inq.company || inq.email}</div>
                    </td>
                    <td className="py-3 px-3 uppercase font-bold text-[10px] text-slate-400">
                      {inq.type}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        inq.status === 'new'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : inq.status === 'reviewed'
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                          : inq.status === 'quoted'
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {inq.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{formatDate(inq.createdAt)}</td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/admin/inquiries`}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-[11px] transition-colors"
                      >
                        Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick Tools & Audit Trail (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Management Shortcuts */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Quick Management</h3>
            <div className="space-y-2">
              <Link
                href="/admin/homepage"
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-between border border-slate-800 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-sky-400" />
                  <span>Homepage Modular Builder</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              </Link>

              <Link
                href="/admin/settings"
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-between border border-slate-800 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Theme Colors & Branding</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              </Link>

              <a
                href="/api/export/products"
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-between border border-slate-800 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Export Full Products CSV</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">CSV</span>
              </a>
            </div>
          </div>

          {/* Activity Audit Trail */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Recent Activity Log</h3>
              <Link href="/admin/activity" className="text-[11px] text-sky-400 hover:underline">View All</Link>
            </div>

            <div className="space-y-3">
              {logs.map((log) => (
                <div key={log.id} className="text-xs space-y-0.5 border-b border-slate-800/60 pb-2.5 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between text-slate-400 text-[10px]">
                    <span className="font-semibold text-sky-400 font-mono">{log.action}</span>
                    <span>{formatDate(log.timestamp)}</span>
                  </div>
                  <div className="text-slate-200 font-medium text-[11px] line-clamp-1">{log.details}</div>
                  <div className="text-[10px] text-slate-500">By {log.user}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

