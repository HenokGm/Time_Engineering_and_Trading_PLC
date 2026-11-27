import React from 'react';
import type { Metadata } from 'next';
import { getProducts, getCategories, getSettings } from '@/lib/db';
import { ProductListingClient } from './product-listing-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Product Catalog | Time Engineering PLC (VoltPulse Series)',
  description: 'Explore certified industrial electrical hardware in Ethiopia: Class H/200 magnet wire, submersible pump wire, XLPE armored power cables, transformers, motors, and switchgear.',
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: {
    category?: string;
    search?: string;
    brand?: string;
    view?: 'detailed' | 'classic' | 'table' | 'compact';
    sort?: 'newest' | 'price-asc' | 'price-desc' | 'name';
  };
}) {
  const products = getProducts({
    categoryId: searchParams.category,
    search: searchParams.search,
    brand: searchParams.brand,
    sortBy: searchParams.sort,
    status: 'published',
  });

  const allProductsForFacets = getProducts({ status: 'published' });
  const categories = getCategories();
  const settings = getSettings();

  return (
    <ProductListingClient
      initialProducts={products}
      allProducts={allProductsForFacets}
      categories={categories}
      settings={settings}
      initialCategory={searchParams.category}
      initialSearch={searchParams.search}
      initialView={searchParams.view || 'detailed'}
      initialSort={searchParams.sort || 'newest'}
    />
  );
}

