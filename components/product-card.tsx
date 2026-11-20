'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useRFQ } from '@/context/rfq-context';
import { useCompare } from '@/context/compare-context';
import { formatCurrency } from '@/lib/utils';
import { 
  Zap, 
  Check, 
  ArrowRight, 
  FileText, 
  Scale, 
  Plus, 
  ShieldCheck, 
  Layers, 
  Eye, 
  PhoneCall 
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  styleOverride?: 'detailed' | 'classic' | 'compact' | 'table';
  currencySymbol?: string;
}

export function ProductCard({ product, styleOverride, currencySymbol = "$" }: ProductCardProps) {
  const { addToRFQ } = useRFQ();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const activeStyle = styleOverride || product.cardStyle || 'detailed';
  const inCompare = mounted ? isInCompare(product.id) : false;

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  const handleAddRFQ = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToRFQ(product, undefined, product.pricing.moq || 1);
  };

  // Table Row View
  if (activeStyle === 'table') {
    return (
      <tr className="border-b border-gray-100 hover:bg-sky-50/50 transition-colors">
        <td className="py-4 px-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-200">
              <img 
                src={product.images[0] || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=200&q=80'} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <Link href={`/products/${product.slug}`} className="font-semibold text-gray-900 hover:text-sky-600 line-clamp-1">
                {product.name}
              </Link>
              <div className="text-xs text-gray-500 font-mono">SKU: {product.sku}</div>
            </div>
          </div>
        </td>
        <td className="py-4 px-4 text-sm text-gray-600 hidden md:table-cell">
          {product.brand}
        </td>
        <td className="py-4 px-4 text-sm text-gray-600 hidden lg:table-cell">
          <div className="max-w-xs truncate">
            {Object.entries(product.attributes).slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(' | ')}
          </div>
        </td>
        <td className="py-4 px-4">
          {product.showPrice ? (
            <div>
              <span className="font-bold text-gray-900 text-sm">
                {formatCurrency(product.pricing.basePrice, "USD", currencySymbol)}
              </span>
              <span className="text-xs text-gray-500 block">{product.pricing.pricePerUnit}</span>
            </div>
          ) : (
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
              RFQ Price
            </span>
          )}
        </td>
        <td className="py-4 px-4 text-sm">
          {product.stock > 0 ? (
            <span className="text-emerald-700 font-medium flex items-center gap-1 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {product.stock} in stock
            </span>
          ) : (
            <span className="text-amber-600 text-xs font-medium">Built-to-Order</span>
          )}
        </td>
        <td className="py-4 px-4 text-right">
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={handleCompareToggle}
              title={inCompare ? "Remove from comparison" : "Add to comparison"}
              className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
                inCompare 
                  ? 'bg-sky-50 border-sky-300 text-sky-700' 
                  : 'border-gray-200 text-gray-500 hover:bg-gray-100'
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>
            <button
              onClick={handleAddRFQ}
              className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium shadow-sm transition-colors flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Quote</span>
            </button>
          </div>
        </td>
      </tr>
    );
  }

  // Compact Minimal Card
  if (activeStyle === 'compact') {
    return (
      <div className="group bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-md transition-all overflow-hidden p-3 flex gap-4 items-center">
        <Link href={`/products/${product.slug}`} className="w-20 h-20 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 relative">
          <img 
            src={product.images[0] || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=300&q=80'} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="text-xs text-sky-600 font-semibold mb-0.5">{product.brand}</div>
          <Link href={`/products/${product.slug}`} className="font-semibold text-gray-900 hover:text-sky-600 line-clamp-1 text-sm block">
            {product.name}
          </Link>
          <div className="text-xs text-gray-500 font-mono mt-0.5">SKU: {product.sku}</div>
          <div className="mt-2 flex items-center justify-between">
            {product.showPrice ? (
              <span className="font-bold text-gray-900 text-sm">
                {formatCurrency(product.pricing.basePrice, "USD", currencySymbol)}
              </span>
            ) : (
              <span className="text-xs text-amber-700 font-semibold">RFQ Required</span>
            )}
            <button
              onClick={handleAddRFQ}
              className="text-xs font-semibold text-sky-600 hover:text-sky-800 flex items-center gap-1"
            >
              + Inquire
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Classic Card
  if (activeStyle === 'classic') {
    return (
      <div className="group bg-white rounded-2xl border border-gray-200 hover:border-sky-400 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
        <div className="relative aspect-video bg-gray-100 overflow-hidden">
          <img 
            src={product.images[0] || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80'} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold shadow-sm bg-sky-600 text-white">
              {product.badge}
            </span>
          )}
        </div>
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold text-sky-600 uppercase tracking-wider mb-1">{product.categoryName}</div>
            <Link href={`/products/${product.slug}`} className="font-bold text-gray-900 hover:text-sky-600 line-clamp-2 text-base transition-colors">
              {product.name}
            </Link>
            <p className="text-xs text-gray-500 mt-2 line-clamp-2">{product.shortDescription}</p>
          </div>
          <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
            {product.showPrice ? (
              <div>
                <span className="text-xs text-gray-400 block">From</span>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(product.pricing.basePrice, "USD", currencySymbol)}
                </span>
                <span className="text-xs text-gray-500 ml-1">{product.pricing.pricePerUnit}</span>
              </div>
            ) : (
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                Custom RFQ
              </span>
            )}
            <button
              onClick={handleAddRFQ}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs transition-colors shadow-sm"
            >
              Add to Quote
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Detailed Technical Card (Default & Most Comprehensive for Industrial B2B)
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 hover:border-sky-400 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Card Header & Media */}
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <img 
            src={product.images[0] || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase shadow-sm bg-[#ECAA32] text-[#001F58]">
              ✨ New Arrival
            </span>
          )}
          {product.badge && (
            <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold shadow-sm ${
              product.badge === 'Best Seller' 
                ? 'bg-amber-500 text-white' 
                : product.badge === 'New' 
                ? 'bg-emerald-600 text-white' 
                : 'bg-sky-600 text-white'
            }`}>
              {product.badge}
            </span>
          )}
          {product.isRfqOnly && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-900/90 text-white backdrop-blur-sm">
              Custom Engineering
            </span>
          )}
        </div>

        {/* Quick Action Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCompareToggle}
            title={inCompare ? "Remove from comparison" : "Add to comparison"}
            className={`p-2 rounded-lg backdrop-blur-md shadow-sm border transition-colors ${
              inCompare 
                ? 'bg-sky-600 border-sky-600 text-white' 
                : 'bg-white/90 border-gray-200 text-gray-700 hover:bg-white hover:text-sky-600'
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
          <Link
            href={`/products/${product.slug}`}
            title="View Full Specifications"
            className="p-2 rounded-lg bg-white/90 backdrop-blur-md border border-gray-200 text-gray-700 hover:bg-white hover:text-sky-600 shadow-sm transition-colors"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>

        {/* Availability Strip */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-6 flex items-center justify-between text-white text-xs">
          <span className="font-mono text-gray-300 text-[11px]">{product.sku}</span>
          <span className="flex items-center gap-1 font-medium">
            <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            {product.stock > 0 ? `${product.stock} In Stock` : 'Custom Order'}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-sky-600 uppercase tracking-wider">{product.brand}</span>
            <span className="text-gray-400">{product.categoryName}</span>
          </div>

          {/* Title */}
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-bold text-gray-900 group-hover:text-sky-600 line-clamp-2 text-base transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Key Attributes Highlights */}
          <div className="mt-3.5 pt-3 border-t border-gray-100 space-y-1.5">
            {Object.entries(product.attributes).slice(0, 3).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between text-xs">
                <span className="text-gray-500 truncate mr-2">{key}:</span>
                <span className="font-medium text-gray-800 text-right truncate max-w-[180px]">{value}</span>
              </div>
            ))}
          </div>

          {/* Variants pill if multiple */}
          {product.variants && product.variants.length > 1 && (
            <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
              <Layers className="w-3 h-3 text-sky-600" />
              <span>{product.variants.length} Gauges / Sizes Available</span>
            </div>
          )}
        </div>

        {/* Pricing & Actions */}
        <div className="pt-4 mt-4 border-t border-gray-100">
          <div className="flex items-baseline justify-between mb-3">
            {product.showPrice ? (
              <div>
                <div className="text-[11px] text-gray-400 uppercase tracking-wider">Industrial Pricing</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-gray-900">
                    {formatCurrency(product.pricing.basePrice, "USD", currencySymbol)}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">/{product.pricing.pricePerUnit}</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-[11px] text-gray-400 uppercase tracking-wider">Pricing</div>
                <span className="inline-block text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                  Direct Quote (RFQ)
                </span>
              </div>
            )}
            
            <span className="text-[11px] text-gray-500 font-medium">
              MOQ: {product.pricing.moq || 1}
            </span>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="py-2.5 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1"
            >
              <span>Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleAddRFQ}
              className="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white text-xs font-bold text-center transition-colors shadow-sm flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to RFQ</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

