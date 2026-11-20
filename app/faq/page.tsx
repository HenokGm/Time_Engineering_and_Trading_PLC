import React from 'react';
import { getCMSPageBySlug } from '@/lib/db';
import { HelpCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function FAQPage() {
  const cmsPage = getCMSPageBySlug('faq');

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Engineering Support Desk
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            Detailed guidance regarding conductor standards, AWG conversion, dielectric testing, and commercial dispatch.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
          {cmsPage ? (
            <div 
              className="prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: cmsPage.content }}
            />
          ) : (
            <div className="text-xs text-gray-500">FAQ content is loading...</div>
          )}
        </div>

        <div className="mt-8 text-center p-6 bg-sky-50 rounded-2xl border border-sky-200 text-xs">
          <span className="font-bold text-sky-900 block mb-1">Still have specific technical questions?</span>
          <Link href="/contact" className="font-extrabold text-sky-700 hover:underline">
            Contact our senior electrical applications engineering team directly →
          </Link>
        </div>
      </div>
    </div>
  );
}

