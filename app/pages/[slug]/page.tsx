import React from 'react';
import { notFound } from 'next/navigation';
import { getCMSPageBySlug } from '@/lib/db';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const page = getCMSPageBySlug(params.slug);
  if (!page) return { title: 'Page Not Found' };
  return {
    title: page.metaTitle || page.title,
    description: page.metaDescription,
  };
}

export default function GenericCMSPage({
  params,
}: {
  params: { slug: string };
}) {
  const page = getCMSPageBySlug(params.slug);
  if (!page) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-sm space-y-6">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight pb-4 border-b border-gray-100">
            {page.title}
          </h1>

          <div
            className="prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
      </div>
    </div>
  );
}

