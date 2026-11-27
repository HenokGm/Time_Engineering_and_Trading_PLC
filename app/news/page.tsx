import React from 'react';
import type { Metadata } from 'next';
import { getBlogPosts } from '@/lib/db';
import NewsClient from './news-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'News & Announcements | Time Engineering PLC',
  description: 'Stay updated with factory expansion milestones, utility transformer deliveries, and IEC/NEMA standards certifications from Time Engineering PLC in Ethiopia.',
};

export default function NewsPage() {
  const posts = getBlogPosts();
  return <NewsClient initialPosts={posts} />;
}
