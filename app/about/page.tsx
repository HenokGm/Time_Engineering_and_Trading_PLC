import React from 'react';
import { getCMSPageBySlug } from '@/lib/db';
import { ShieldCheck, Award, Zap, Factory, CheckCircle2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function AboutPage() {
  const page = getCMSPageBySlug('about');

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Established 1994
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
            About VoltPulse Electrical Industries
          </h1>
          <p className="text-sm text-gray-600 mt-3 max-w-2xl mx-auto">
            Manufacturing high-temperature magnet wire, heavy distribution power cables, transformers, and industrial switchgear for over three decades.
          </p>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-center shadow-xs">
            <div className="text-2xl font-black text-sky-600">32+</div>
            <div className="text-xs text-gray-600 font-semibold mt-1">Years Operating</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-center shadow-xs">
            <div className="text-2xl font-black text-sky-600">99.99%</div>
            <div className="text-xs text-gray-600 font-semibold mt-1">ETP Copper Purity</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-center shadow-xs">
            <div className="text-2xl font-black text-sky-600">4,500+</div>
            <div className="text-xs text-gray-600 font-semibold mt-1">Stocked Products</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-200 text-center shadow-xs">
            <div className="text-2xl font-black text-sky-600">48</div>
            <div className="text-xs text-gray-600 font-semibold mt-1">Export Nations</div>
          </div>
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-sm space-y-6">
          {page ? (
            <div 
              className="prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          ) : (
            <p className="text-gray-500 text-sm">Content loading...</p>
          )}
        </div>
      </div>
    </div>
  );
}

