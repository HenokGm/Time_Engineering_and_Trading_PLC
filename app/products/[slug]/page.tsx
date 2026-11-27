import React from 'react';
import { notFound } from 'next/navigation';
import { getProductBySlug, getProducts, getSettings } from '@/lib/db';
import { ProductDetailClient } from './product-detail-client';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.seo?.metaTitle || product.name,
    description: product.seo?.metaDescription || product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images.length > 0 ? [product.images[0]] : [],
    },
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const allProducts = getProducts({ status: 'published' });
  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && (
      product.relatedProductIds?.includes(p.id) || 
      p.categoryId === product.categoryId
    ))
    .slice(0, 3);

  const settings = getSettings();

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={relatedProducts}
      settings={settings}
    />
  );
}

