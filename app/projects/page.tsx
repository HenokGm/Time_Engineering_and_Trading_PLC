import React from 'react';
import { getCMSPageBySlug } from '@/lib/db';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function ProjectsPage() {
  const page = getCMSPageBySlug('projects');

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Field Proven Reliability
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
            Case Studies & Project Installations
          </h1>
          <p className="text-sm text-gray-600 mt-3 max-w-2xl mx-auto">
            Discover how VoltPulse enameled conductors, XLPE power lines, and dry transformers perform in deep wells, power grids, and data centers.
          </p>
        </div>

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

