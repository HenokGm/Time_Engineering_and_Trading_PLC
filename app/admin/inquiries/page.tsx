'use client';

import React, { useState, useEffect } from 'react';
import { Inquiry } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { FileCheck, Mail, Phone, Building2, Clock, CheckCircle2, User, Send, Edit, RefreshCw } from 'lucide-react';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Edit fields
  const [status, setStatus] = useState<Inquiry['status']>('new');
  const [adminNotes, setAdminNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [saving, setSaving] = useState(false);

  const loadInquiries = () => {
    setLoading(true);
    fetch('/api/inquiries')
      .then(res => res.json())
      .then(data => {
        setInquiries(data);
        if (data.length > 0 && !selectedInquiry) {
          setSelectedInquiry(data[0]);
          setStatus(data[0].status);
          setAdminNotes(data[0].adminNotes || '');
          setAssignedTo(data[0].assignedTo || '');
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const selectInquiry = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setStatus(inq.status);
    setAdminNotes(inq.adminNotes || '');
    setAssignedTo(inq.assignedTo || '');
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/inquiries/${selectedInquiry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminNotes, assignedTo }),
      });
      if (res.ok) {
        const updated = await res.json();
        setSelectedInquiry(updated);
        setInquiries(prev => prev.map(i => i.id === updated.id ? updated : i));
        alert('Inquiry status updated successfully.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const filtered = inquiries.filter(i => {
    if (filterStatus === 'all') return true;
    return i.status === filterStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
          Lead & Quotation Pipeline
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Orders & RFQ Quotation Management
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review bills of materials submitted by motor rewinders, transformer manufacturers, and utility contractors.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        {['all', 'new', 'reviewed', 'quoted', 'converted', 'closed'].map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-lg uppercase tracking-wider transition-colors ${
              filterStatus === st 
                ? 'bg-[#FA8D00] text-white font-bold' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {st} ({inquiries.filter(i => st === 'all' || i.status === st).length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {loading ? (
            <div className="p-8 text-center text-slate-500 text-xs">Loading inquiries...</div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs bg-white rounded-2xl border border-slate-200">
              No inquiries found in this view.
            </div>
          ) : (
            filtered.map((inq) => (
              <div
                key={inq.id}
                onClick={() => selectInquiry(inq)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedInquiry?.id === inq.id
                    ? 'bg-slate-50 border-sky-500 ring-1 ring-sky-500 shadow-md'
                    : 'bg-white border-slate-200 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono text-[#FA8D00] font-bold">{inq.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    inq.status === 'new' ? 'bg-amber-50 text-amber-700' :
                    inq.status === 'reviewed' ? 'bg-orange-50 text-[#FA8D00]' :
                    inq.status === 'quoted' ? 'bg-indigo-50 text-indigo-700' :
                    'bg-emerald-50 text-emerald-700'
                  }`}>
                    {inq.status}
                  </span>
                </div>
                <div className="font-bold text-slate-900 text-sm">{inq.customerName}</div>
                <div className="text-[11px] text-slate-500">{inq.company || inq.email}</div>
                <div className="text-[10px] text-slate-500 mt-2 flex items-center justify-between">
                  <span>{formatDate(inq.createdAt)}</span>
                  <span>{inq.items?.length || 0} line items</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Details Panel (7 cols) */}
        <div className="lg:col-span-7">
          {selectedInquiry ? (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <span className="text-[10px] font-bold text-[#FA8D00] uppercase font-mono">{selectedInquiry.id} • {selectedInquiry.type.toUpperCase()}</span>
                  <h2 className="text-xl font-bold text-slate-900">{selectedInquiry.customerName}</h2>
                </div>
                <span className="text-xs text-slate-500">{formatDate(selectedInquiry.createdAt)}</span>
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-500 block">Corporate Email:</span>
                  <a href={`mailto:${selectedInquiry.email}`} className="text-[#FA8D00] font-semibold hover:underline">
                    {selectedInquiry.email}
                  </a>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 block">Phone / WhatsApp:</span>
                  <a href={`tel:${selectedInquiry.phone}`} className="text-slate-800 font-semibold">
                    {selectedInquiry.phone || 'Not provided'}
                  </a>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <span className="text-slate-500 block">Company / Organization:</span>
                  <span className="text-slate-800 font-bold">{selectedInquiry.company || 'Private Entity'}</span>
                </div>
              </div>

              {/* Message */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                {selectedInquiry.message}
              </div>

              {/* Requested Items (Bill of Materials) */}
              {selectedInquiry.items && selectedInquiry.items.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Requested Equipment & Wire Gauges ({selectedInquiry.items.length})
                  </h3>
                  <div className="divide-y divide-slate-100 bg-slate-50 rounded-xl border border-slate-200 p-3 text-xs">
                    {selectedInquiry.items.map((item, idx) => (
                      <div key={idx} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-slate-900">{item.productName}</div>
                          {item.selectedVariant && (
                            <div className="text-[11px] text-[#FA8D00]">{item.selectedVariant}</div>
                          )}
                          <div className="text-[10px] text-slate-500 font-mono">SKU: {item.sku}</div>
                          {item.notes && <div className="text-[10px] text-amber-700 italic mt-0.5">Note: {item.notes}</div>}
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-extrabold text-slate-900">Qty: {item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Workflow Status & Notes Form */}
              <form onSubmit={handleUpdate} className="pt-4 border-t border-slate-200 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Status Workflow</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    >
                      <option value="new">New (Needs Engineering Review)</option>
                      <option value="reviewed">Reviewed (Specifications Checked)</option>
                      <option value="quoted">Quoted (Pro-forma Sent)</option>
                      <option value="converted">Converted to Purchase Order</option>
                      <option value="closed">Closed / Expired</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Assigned Sales Engineer</label>
                    <input
                      type="text"
                      value={assignedTo}
                      onChange={(e) => setAssignedTo(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Internal Engineering / Commercial Notes</label>
                  <textarea
                    rows={2}
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Log quotation details, customer credit status, or freight quote estimates..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md transition-colors"
                >
                  {saving ? 'Updating...' : 'Update Lead Status'}
                </button>
              </form>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs bg-white rounded-2xl border border-slate-200">
              Select an inquiry on the left to inspect customer coordinates and quotation schedule.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

