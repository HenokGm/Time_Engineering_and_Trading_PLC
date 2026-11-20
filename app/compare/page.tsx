'use client';

import React from 'react';
import Link from 'next/link';
import { useCompare } from '@/context/compare-context';
import { useRFQ } from '@/context/rfq-context';
import { formatCurrency } from '@/lib/utils';
import { Scale, Trash2, Plus, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const { addToRFQ } = useRFQ();

  // Aggregate all unique attribute keys across compared products
  const allAttributeKeys = Array.from(
    new Set(compareList.flatMap(p => Object.keys(p.attributes)))
  );

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 mb-2">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Products</span>
            </Link>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Electrical Specifications Comparison
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Compare conductor metallurgy, temperature ratings, dielectric breakdown voltages, and unit pricing side-by-side.
            </p>
          </div>

          {compareList.length > 0 && (
            <button
              onClick={clearCompare}
              className="px-4 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors self-start sm:self-auto"
            >
              Clear Comparison Matrix
            </button>
          )}
        </div>

        {compareList.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 mx-auto flex items-center justify-center">
              <Scale className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">No Products Selected for Comparison</h2>
            <p className="text-xs text-gray-500">
              Click the scale icon on any product card or detail page to add up to 4 electrical items to this matrix.
            </p>
            <Link
              href="/products"
              className="inline-block px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-sm transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-slate-900 text-white">
                    <th className="py-5 px-6 w-1/4 text-xs font-black uppercase tracking-wider text-slate-300">
                      Electrical Parameter
                    </th>
                    {compareList.map((product) => (
                      <th key={product.id} className="py-5 px-6 min-w-[240px] align-top">
                        <div className="flex items-start justify-between gap-2">
                          <img 
                            src={product.images[0]} 
                            alt={product.name} 
                            className="w-16 h-16 rounded-lg object-cover border border-slate-700 flex-shrink-0"
                          />
                          <button
                            onClick={() => removeFromCompare(product.id)}
                            className="text-slate-400 hover:text-red-400 p-1"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="mt-3">
                          <div className="text-[11px] text-sky-400 font-bold uppercase">{product.brand}</div>
                          <Link href={`/products/${product.slug}`} className="font-bold text-sm text-white hover:text-sky-300 line-clamp-2 block mt-0.5">
                            {product.name}
                          </Link>
                          <div className="text-[11px] text-slate-400 font-mono mt-0.5">SKU: {product.sku}</div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                  {/* Pricing Row */}
                  <tr className="bg-sky-50/50">
                    <td className="py-3 px-6 font-bold text-gray-800">Base Unit Pricing</td>
                    {compareList.map(p => (
                      <td key={p.id} className="py-3 px-6 font-extrabold text-sky-700 text-base">
                        {p.showPrice ? formatCurrency(p.pricing.basePrice) : 'RFQ Price'}
                        <span className="text-xs font-normal text-gray-500 block">{p.pricing.pricePerUnit}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Stock & MOQ */}
                  <tr>
                    <td className="py-3 px-6 font-bold text-gray-800">Inventory Status & MOQ</td>
                    {compareList.map(p => (
                      <td key={p.id} className="py-3 px-6">
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                          p.stock > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {p.stock > 0 ? `${p.stock} In Stock` : 'Custom Order'}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">MOQ: {p.pricing.moq || 1} unit(s)</div>
                      </td>
                    ))}
                  </tr>

                  {/* Lead Time */}
                  <tr className="bg-gray-50/50">
                    <td className="py-3 px-6 font-bold text-gray-800">Factory Dispatch Time</td>
                    {compareList.map(p => (
                      <td key={p.id} className="py-3 px-6 text-gray-700">
                        {p.leadTime}
                      </td>
                    ))}
                  </tr>

                  {/* Category */}
                  <tr>
                    <td className="py-3 px-6 font-bold text-gray-800">Primary Category</td>
                    {compareList.map(p => (
                      <td key={p.id} className="py-3 px-6 text-gray-700">
                        {p.categoryName}
                      </td>
                    ))}
                  </tr>

                  {/* Dynamic Technical Specs */}
                  {allAttributeKeys.map((key) => (
                    <tr key={key} className="hover:bg-sky-50/30 transition-colors">
                      <td className="py-3 px-6 font-semibold text-gray-600">{key}</td>
                      {compareList.map(p => (
                        <td key={p.id} className="py-3 px-6 font-medium text-gray-900">
                          {p.attributes[key] || '—'}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Action Row */}
                  <tr className="bg-gray-50">
                    <td className="py-4 px-6 font-bold text-gray-800">Quotation Action</td>
                    {compareList.map(p => (
                      <td key={p.id} className="py-4 px-6">
                        <button
                          onClick={() => addToRFQ(p)}
                          className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to RFQ</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

