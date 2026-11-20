import React from 'react';
import { notFound } from 'next/navigation';
import { getProductById, getCategories } from '@/lib/db';
import { ProductForm } from '@/components/admin/product-form';

export const dynamic = 'force-dynamic';

export default function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const categories = getCategories();

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
          Product Modification
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Edit Product: {product.name}
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Update specifications, packaging variants, pricing tiers, and document attachments.
        </p>
      </div>

      <ProductForm initialProduct={product} categories={categories} />
    </div>
  );
}

