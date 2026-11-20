'use client';

import React from 'react';
import Link from 'next/link';
import { useRFQ } from '@/context/rfq-context';
import { formatCurrency } from '@/lib/utils';
import { X, Trash2, Plus, Minus, ArrowRight, Send, ShieldCheck, FileCheck } from 'lucide-react';

export function RFQDrawer({ currencySymbol = "$" }: { currencySymbol?: string }) {
  const { 
    items, 
    isOpen, 
    setIsOpen, 
    removeFromRFQ, 
    updateQuantity, 
    updateNotes, 
    clearRFQ, 
    totalItems, 
    estimatedTotal 
  } = useRFQ();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-slate-900 text-white">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-sky-500/20 text-sky-400 rounded-lg">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold">Request for Quote (RFQ)</h2>
                <p className="text-xs text-gray-300">{totalItems} {totalItems === 1 ? 'item' : 'items'} in your quotation schedule</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-gray-100">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
                <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center mb-4">
                  <FileCheck className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1">Your RFQ Schedule is Empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mb-6">
                  Browse our catalog of enameled magnet wire, power cables, and transformers to add items to your RFQ inquiry.
                </p>
                <Link
                  href="/products"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors shadow-sm"
                >
                  Explore Products
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex gap-3">
                    <img 
                      src={item.image} 
                      alt={item.productName} 
                      className="w-16 h-16 rounded-lg object-cover border border-gray-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">{item.productName}</h4>
                      {item.variantName && (
                        <div className="text-xs text-sky-600 font-medium">{item.variantName}</div>
                      )}
                      <div className="text-xs text-gray-400 font-mono">SKU: {item.sku}</div>
                      
                      <div className="mt-2 flex items-center justify-between">
                        {/* Qty Selector */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-200 text-gray-600 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="w-12 text-center text-xs font-bold bg-transparent border-none focus:outline-none"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-200 text-gray-600 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Estimated Price */}
                        <div className="text-right">
                          <div className="text-xs font-bold text-gray-900">
                            {formatCurrency(item.unitPrice * item.quantity, "USD", currencySymbol)}
                          </div>
                          <div className="text-[10px] text-gray-400">
                            {formatCurrency(item.unitPrice, "USD", currencySymbol)} {item.pricePerUnit}
                          </div>
                        </div>

                        {/* Delete button */}
                        <button
                          onClick={() => removeFromRFQ(item.id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 rounded transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Item custom note */}
                      <input 
                        type="text" 
                        placeholder="Add length, spool type, or tolerance requirement..."
                        value={item.notes || ''}
                        onChange={(e) => updateNotes(item.id, e.target.value)}
                        className="mt-2 w-full text-[11px] px-2.5 py-1 rounded bg-gray-50 border border-gray-200 focus:bg-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Actions */}
          {items.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>Total Items Requested:</span>
                <span className="font-semibold text-gray-900">{totalItems} units / spools</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="font-bold text-gray-700">Estimated Project Total:</span>
                <span className="text-lg font-black text-gray-900">
                  {formatCurrency(estimatedTotal, "USD", currencySymbol)}
                </span>
              </div>

              <div className="space-y-2">
                <Link
                  href="/rfq"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Proceed to Formal RFQ Submission</span>
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Link>

                <button
                  onClick={clearRFQ}
                  className="w-full py-2 text-center text-xs text-gray-500 hover:text-red-600 font-medium transition-colors"
                >
                  Clear quotation schedule
                </button>
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Quotes reviewed by certified electrical engineers</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

