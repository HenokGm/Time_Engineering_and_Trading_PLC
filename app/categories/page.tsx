import React from 'react';
import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/db';
import { Zap, Droplets, Cable, Layers, Cpu, ShieldAlert, Wrench, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function CategoriesPage() {
  const categories = getCategories();
  const products = getProducts({ status: 'published' });
  const iconMap: Record<string, any> = { Zap, Droplets, Cable, Layers, Cpu, ShieldAlert, Wrench };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Dynamic Hierarchy
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Electrical Equipment & Winding Wire Categories
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Structured industrial divisions covering magnetic winding wires, medium-voltage power distribution cables, substation transformers, and industrial circuit protection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const catProducts = products.filter(p => p.categoryId === cat.id || p.secondaryCategoryIds?.includes(cat.id));
            const IconComp = iconMap[cat.icon || 'Zap'] || Zap;

            return (
              <div
                key={cat.id}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="aspect-video relative overflow-hidden bg-gray-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-sky-600 text-white rounded-xl shadow-md">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h2 className="font-bold text-lg leading-tight">{cat.name}</h2>
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                      {catProducts.length} Products
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-gray-600 leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  <div className="space-y-3">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Popular Specifications in this Class:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {catProducts.slice(0, 3).map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          className="text-[11px] font-semibold text-gray-700 bg-gray-100 hover:bg-sky-100 hover:text-sky-700 px-2.5 py-1 rounded-lg transition-colors truncate max-w-[200px]"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <Link
                        href={`/products?category=${cat.id}`}
                        className="text-xs font-extrabold text-sky-600 hover:text-sky-800 flex items-center gap-1"
                      >
                        <span>View Category Catalog</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

