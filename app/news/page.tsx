import React from 'react';
import { getBlogPosts } from '@/lib/db';
import { NewsClient } from './news-client';

export const dynamic = 'force-dynamic';

export default function NewsPage() {
  const posts = getBlogPosts();
  return <NewsClient posts={posts} />;
}
