import React from 'react';
import type { Metadata } from 'next';
import { 
  getSettings, 
  getHomePageSections, 
  getProducts, 
  getCategories, 
  getBlogPosts 
} from '@/lib/db';
import { HomePageRenderer } from '@/components/homepage-sections';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Time Engineering PLC | Industrial Electrical Systems & Machinery Trading',
  description: 'Ethiopia premier supplier of Class H/200 magnet wire, XLPE power cables, cast resin & oil transformers, electric motors, and switchgear. IEC & NEMA certified with guaranteed 2-hour RFQ turnaround.',
};

export default function HomePage() {
  const settings = getSettings();
  const sections = getHomePageSections();
  const products = getProducts({ status: 'published' });
  const categories = getCategories();
  const posts = getBlogPosts();

  return (
    <HomePageRenderer 
      sections={sections}
      products={products}
      categories={categories}
      posts={posts}
      settings={settings}
    />
  );
}

