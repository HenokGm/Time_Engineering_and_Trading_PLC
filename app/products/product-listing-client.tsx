'use client';

import React, { useState, useMemo } from 'react';
import { Product, Category, BrandingSettings } from '@/lib/types';
import { ProductCard } from '@/components/product-card';
import { 
  Search, 
  Filter, 
  Grid3X3, 
  LayoutGrid, 
  List, 
  Table as TableIcon, 
  X, 
  ChevronRight, 
  SlidersHorizontal, 
  Zap, 
  Check 
} from 'lucide-react';

interface ProductListingClientProps {
  initialProducts: Product[];
  allProducts: Product[];
  categories: Category[];
  settings: BrandingSettings;
  initialCategory?: string;
  initialSearch?: string;
  initialView: 'detailed' | 'classic' | 'table' | 'compact';
  initialSort: string;
}

export function ProductListingClient({
  initialProducts,
  allProducts,
  categories,
  settings,
  initialCategory,
  initialSearch,
  initialView,
  initialSort,
}: ProductListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || '');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch || '');
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [viewMode, setViewMode] = useState<'detailed' | 'classic' | 'table' | 'compact'>(initialView);
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [onlyNewArrivals, setOnlyNewArrivals] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Extract unique brands from all products
  const brands = useMemo(() => {
    return Array.from(new Set(allProducts.map(p => p.brand).filter(Boolean)));
  }, [allProducts]);

  // Client-side filtering & sorting
  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

    if (selectedCategory) {
      list = list.filter(p => p.categoryId === selectedCategory || p.secondaryCategoryIds?.includes(selectedCategory));
    }

    if (selectedBrand) {
      list = list.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }

    if (onlyInStock) {
      list = list.filter(p => p.stock > 0);
    }

    if (onlyNewArrivals) {
      list = list.filter(p => p.isNewArrival || p.badge === 'New');
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        Object.values(p.attributes).some(v => String(v).toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.pricing.basePrice - b.pricing.basePrice);
        break;
      case 'price-desc':
        list.sort((a, b) => b.pricing.basePrice - a.pricing.basePrice);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        break;
    }

    return list;
  }, [allProducts, selectedCategory, selectedBrand, onlyInStock, onlyNewArrivals, searchQuery, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setSearchQuery('');
    setOnlyInStock(false);
    setOnlyNewArrivals(false);
  };

  const hasActiveFilters = !!(selectedCategory || selectedBrand || searchQuery || onlyInStock || onlyNewArrivals);

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb & Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="font-semibold text-gray-800">Electrical Equipment Catalog</span>
            {selectedCategory && (
              <>
                <ChevronRight className="w-3 h-3" />
                <span className="text-sky-600 font-bold">
                  {categories.find(c => c.id === selectedCategory)?.name}
                </span>
              </>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Industrial Electrical Equipment & Cables
          </h1>
          <p className="text-sm text-gray-600 mt-1 max-w-3xl">
            Browse high-temperature enameled magnet wire spools, XLPE armored distribution cables, dry-type cast resin transformers, and heavy electric motors.
          </p>
        </div>

        {/* Toolbar Bar */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by gauge (18 AWG), voltage, standard..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-sky-500 bg-gray-50 focus:bg-white"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Controls Right */}
          <div className="flex items-center flex-wrap gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold flex items-center gap-1.5 hover:bg-gray-50 text-gray-700"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters ({hasActiveFilters ? 'Active' : 'All'})</span>
            </button>

            {/* Quick New Arrivals Toggle */}
            <button
              onClick={() => setOnlyNewArrivals(!onlyNewArrivals)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                onlyNewArrivals
                  ? 'bg-[#001F58] text-[#ECAA32] border border-[#ECAA32]/40 shadow-xs'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>✨ New Arrivals</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <span className="font-medium hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="py-2 px-3 rounded-xl border border-gray-200 bg-white text-xs font-semibold focus:outline-none focus:border-sky-500"
              >
                <option value="newest">Featured & Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Alphabetical (A-Z)</option>
              </select>
            </div>

            {/* View Mode Toggle Buttons */}
            <div className="hidden sm:flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50 p-0.5">
              <button
                onClick={() => setViewMode('detailed')}
                title="Detailed Technical Cards"
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'detailed' ? 'bg-white shadow-sm text-sky-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('classic')}
                title="Classic Grid"
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'classic' ? 'bg-white shadow-sm text-sky-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('compact')}
                title="Compact List"
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'compact' ? 'bg-white shadow-sm text-sky-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                title="Technical Specifications Table"
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-white shadow-sm text-sky-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <TableIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters Pill Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
            <span className="text-gray-500 font-medium">Active Filters:</span>
            {selectedCategory && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 font-semibold">
                Category: {categories.find(c => c.id === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedBrand && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-semibold">
                Brand: {selectedBrand}
                <button onClick={() => setSelectedBrand('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {onlyInStock && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                In Stock Only
                <button onClick={() => setOnlyInStock(false)}><X className="w-3 h-3" /></button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">
                Search: &ldquo;{searchQuery}&rdquo;
                <button onClick={() => setSearchQuery('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            <button
              onClick={clearAllFilters}
              className="text-xs text-red-600 hover:underline font-semibold ml-2"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter Column */}
          <aside className={`lg:block ${mobileFilterOpen ? 'block' : 'hidden'} space-y-6`}>
            {/* Category Filter */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center justify-between">
                <span>Categories</span>
                {selectedCategory && (
                  <button onClick={() => setSelectedCategory('')} className="text-xs text-sky-600 font-medium">Reset</button>
                )}
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                    selectedCategory === '' ? 'bg-sky-50 text-sky-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[11px] text-gray-400">{allProducts.length}</span>
                </button>
                {categories.map((cat) => {
                  const count = allProducts.filter(p => p.categoryId === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                        selectedCategory === cat.id ? 'bg-sky-50 text-sky-700 font-bold' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="truncate mr-2">{cat.name}</span>
                      <span className="text-[11px] text-gray-400 font-mono">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Manufacturer / Brand Filter */}
            {brands.length > 0 && (
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="font-bold text-gray-900 text-sm">Manufacturer / Brand</h3>
                <div className="space-y-1">
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(selectedBrand === b ? '' : b)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                        selectedBrand === b ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span>{b}</span>
                      {selectedBrand === b && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Availability */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-800">
                <input 
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded text-sky-600 focus:ring-sky-500 w-4 h-4"
                />
                <span>In Stock Warehouse Items Only</span>
              </label>
            </div>

            {/* RFQ Assistance Banner */}
            <div className="bg-gradient-to-br from-slate-900 to-sky-950 text-white p-5 rounded-2xl shadow-sm space-y-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Zap className="w-5 h-5 fill-amber-300 text-amber-300" />
              </div>
              <h4 className="font-bold text-sm">Need Custom Spec or Tender Quotation?</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Send your bill of quantities (BOQ) or single-line diagram (SLD) directly to our electrical engineers.
              </p>
              <a
                href="/rfq"
                className="block text-center w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-colors"
              >
                Launch Multi-Item RFQ
              </a>
            </div>
          </aside>

          {/* Product Grid / Table Display */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 mx-auto flex items-center justify-center">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">No Electrical Equipment Matched Your Criteria</h3>
                <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
                  Try clearing your search keyword or selected category filters to view all products in the VoltPulse catalog.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-colors shadow-sm"
                >
                  Clear All Filters
                </button>
              </div>
            ) : viewMode === 'table' ? (
              /* Table Mode */
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                        <th className="py-3 px-4">Product / SKU</th>
                        <th className="py-3 px-4 hidden md:table-cell">Manufacturer</th>
                        <th className="py-3 px-4 hidden lg:table-cell">Key Specifications</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Inventory</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          styleOverride="table"
                          currencySymbol={settings.currencySymbol}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : viewMode === 'compact' ? (
              /* Compact List Mode */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    styleOverride="compact"
                    currencySymbol={settings.currencySymbol}
                  />
                ))}
              </div>
            ) : (
              /* Grid Mode (Detailed or Classic) */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    styleOverride={viewMode}
                    currencySymbol={settings.currencySymbol}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

