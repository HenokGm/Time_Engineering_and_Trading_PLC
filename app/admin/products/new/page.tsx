import React from 'react';
import { getCategories } from '@/lib/db';
import { ProductForm } from '@/components/admin/product-form';

export const dynamic = 'force-dynamic';

export default function NewProductPage() {
  const categories = getCategories();

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
          Catalog Creation
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Add New Electrical Product
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Define wire metallurgy, insulation class, dielectric tolerances, and gauge spool variants.
        </p>
      </div>

      <ProductForm categories={categories} />
    </div>
  );
}

