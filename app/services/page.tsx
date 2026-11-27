import React from 'react';
import type { Metadata } from 'next';
import { getCMSPageBySlug } from '@/lib/db';
import Link from 'next/link';
import { Wrench, ArrowRight, ShieldCheck, Cpu, Cable, CheckCircle } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Specialized Electrical Services | Time Engineering PLC',
  description: 'Custom stator coil winding, transformer oil testing, high-voltage diagnostic insulation testing, and turnkey cable cutting schedules by Time Engineering PLC.',
};

export default function ServicesPage() {
  const page = getCMSPageBySlug('services');

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Turnkey Engineering Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
            Specialized Electrical Services
          </h1>
          <p className="text-sm text-gray-600 mt-3 max-w-2xl mx-auto">
            From custom coil winding prototyping and high-voltage diagnostic testing to factory cable cutting schedules.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-sm space-y-6 mb-8">
          {page ? (
            <div 
              className="prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          ) : (
            <p className="text-gray-500 text-sm">Content loading...</p>
          )}
        </div>

        <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold">Have a Custom Technical Project?</h3>
            <p className="text-xs text-slate-300">Talk directly with our factory winding engineers.</p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5 flex-shrink-0"
          >
            <span>Book Engineering Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

