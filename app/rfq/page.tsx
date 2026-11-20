'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRFQ } from '@/context/rfq-context';
import { formatCurrency } from '@/lib/utils';
import { 
  FileCheck, 
  Trash2, 
  Plus, 
  Minus, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft, 
  Clock, 
  PhoneCall, 
  Building2, 
  MapPin, 
  Layers 
} from 'lucide-react';

export default function RFQPage() {
  const { 
    items, 
    totalItems, 
    estimatedTotal, 
    updateQuantity, 
    updateNotes, 
    removeFromRFQ, 
    clearRFQ 
  } = useRFQ();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [destination, setDestination] = useState('');
  const [requiredDelivery, setRequiredDelivery] = useState('Standard (1-2 Weeks)');
  const [projectMessage, setProjectMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [inquiryId, setInquiryId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fullMessage = `
Project Scope & Delivery:
- Delivery Address / Port: ${destination || 'Not specified'}
- Required Delivery Timeline: ${requiredDelivery}
- Additional Instructions: ${projectMessage || 'None'}
      `.trim();

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'rfq',
          customerName,
          email,
          phone,
          company,
          message: fullMessage,
          items: items.map(item => ({
            productId: item.productId,
            productName: item.productName,
            sku: item.sku,
            quantity: item.quantity,
            selectedVariant: item.variantName,
            notes: item.notes,
          })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setInquiryId(data.id);
        setSubmitted(true);
        clearRFQ();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to submit RFQ. Please check your network connection.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-slate-50 min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-xl space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest block">
              Quotation Transmitted
            </span>

            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Formal RFQ Schedule Received
            </h1>

            <p className="text-sm text-gray-600 leading-relaxed">
              Thank you, <strong className="text-gray-900">{customerName}</strong>. Your quotation request has been registered under Reference ID <strong className="text-sky-700 font-mono">{inquiryId}</strong>.
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-gray-200 text-xs text-left space-y-2 text-gray-600">
              <div className="flex items-center gap-2 font-bold text-gray-800">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>Next Steps & Response Timeline:</span>
              </div>
              <p>• Our senior electrical applications engineer will review your specifications and gauge tolerances.</p>
              <p>• A commercial pro-forma quotation with delivery CIF/FOB pricing will be emailed to <strong className="text-gray-900">{email}</strong> within 2 business hours.</p>
              <p>• Complete Mill Test Certificates (MTC) and RoHS compliance sheets will be appended.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link
                href="/products"
                className="flex-1 py-3 px-5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-colors shadow-sm"
              >
                Browse Additional Equipment
              </Link>
              <Link
                href="/"
                className="flex-1 py-3 px-5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-xs transition-colors"
              >
                Return to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 mb-3">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping Equipment</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Request for Quotation (RFQ) Schedule
          </h1>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Configure your bill of materials (BOM), adjust quantities, and submit for direct factory pricing and shipping lead times.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 mx-auto flex items-center justify-center">
              <FileCheck className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Your Quotation Schedule is Empty</h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Explore our electrical catalog to add magnet wire spools, power distribution cables, or heavy transformers to your inquiry list.
            </p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-colors shadow-sm"
            >
              Browse Products Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Items List (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                  <h2 className="font-bold text-gray-900 text-base">
                    Quotation Items ({totalItems})
                  </h2>
                  <button
                    onClick={clearRFQ}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <div key={item.id} className="py-5 first:pt-4 last:pb-0 flex gap-4">
                      <img 
                        src={item.image} 
                        alt={item.productName} 
                        className="w-20 h-20 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-gray-900 text-sm">{item.productName}</h3>
                            {item.variantName && (
                              <div className="text-xs text-sky-600 font-semibold">{item.variantName}</div>
                            )}
                            <div className="text-xs text-gray-400 font-mono mt-0.5">SKU: {item.sku}</div>
                          </div>
                          <button
                            onClick={() => removeFromRFQ(item.id)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-4">
                          {/* Qty Selector */}
                          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 hover:bg-gray-200 text-gray-600 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-14 text-center text-xs font-bold bg-transparent border-none focus:outline-none"
                            />
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 hover:bg-gray-200 text-gray-600 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Item Subtotal */}
                          <div className="text-right">
                            <div className="text-sm font-extrabold text-gray-900">
                              {formatCurrency(item.unitPrice * item.quantity)}
                            </div>
                            <div className="text-[11px] text-gray-400">
                              {formatCurrency(item.unitPrice)} {item.pricePerUnit}
                            </div>
                          </div>
                        </div>

                        {/* Custom requirement note */}
                        <div className="mt-2.5">
                          <input
                            type="text"
                            placeholder="Add specific spool size, packaging, or inspection instructions..."
                            value={item.notes || ''}
                            onChange={(e) => updateNotes(item.id, e.target.value)}
                            className="w-full text-xs px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:border-sky-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal Strip */}
                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500 block">Estimated Schedule Total:</span>
                    <span className="text-2xl font-black text-gray-900">{formatCurrency(estimatedTotal)}</span>
                  </div>
                  <span className="text-xs text-gray-400 max-w-xs text-right">
                    * Final quotation may include volume discounts and freight based on destination port.
                  </span>
                </div>
              </div>

              {/* Quality & Traceability Notice */}
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 text-xs text-sky-900 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold mb-1">Certified Batch Inspection Guaranteed</h4>
                  <p className="text-sky-800 leading-relaxed">
                    All deliveries are accompanied by complete Mill Test Certificates (MTC) with chemical composition of copper cathode, elongation, dielectric withstand test reports, and RoHS conformity.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Customer & Project Submission Form (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-black text-gray-900 tracking-tight">
                    Project & Contact Information
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Enter your company coordinates to receive the official quotation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Michael Vance"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="m.vance@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Electrical Contracting LLC"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Destination City, Country or Port
                    </label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Houston TX, USA (or CIF Rotterdam)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Required Delivery Timeline
                    </label>
                    <select
                      value={requiredDelivery}
                      onChange={(e) => setRequiredDelivery(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500 bg-white"
                    >
                      <option value="Urgent Breakdown (< 3 Days)">Urgent Breakdown / Emergency (&lt; 3 Days)</option>
                      <option value="Standard (1-2 Weeks)">Standard (1-2 Weeks)</option>
                      <option value="Scheduled Project (1-2 Months)">Scheduled Project (1-2 Months)</option>
                      <option value="Annual Framework Contract">Annual Framework Contract</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Additional Technical Requirements / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={projectMessage}
                      onChange={(e) => setProjectMessage(e.target.value)}
                      placeholder="Specify cable drum lengths, voltage tap settings, or custom spool weights..."
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-black text-sm shadow-lg shadow-sky-600/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Transmitting Schedule...' : 'Submit Formal RFQ for Engineering Review'}</span>
                  </button>

                  <p className="text-[11px] text-gray-400 text-center">
                    Official quote with payment terms and dispatch schedule returned within 2 hours.
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

