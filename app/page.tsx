import React from 'react';
import { 
  getSettings, 
  getHomePageSections, 
  getProducts, 
  getCategories, 
  getBlogPosts 
} from '@/lib/db';
import { HomePageRenderer } from '@/components/homepage-sections';

export const dynamic = 'force-dynamic';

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

