'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product, Category, ProductVariant, TierPrice } from '@/lib/types';
import { 
  Save, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Layers, 
  Tag, 
  FileText, 
  Sliders, 
  Check, 
  Zap, 
  FileDown 
} from 'lucide-react';

interface ProductFormProps {
  initialProduct?: Product;
  categories: Category[];
}

export function ProductForm({ initialProduct, categories }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!initialProduct;

  const [name, setName] = useState(initialProduct?.name || '');
  const [sku, setSku] = useState(initialProduct?.sku || '');
  const [slug, setSlug] = useState(initialProduct?.slug || '');
  const [brand, setBrand] = useState(initialProduct?.brand || 'Time Engineering');
  const [categoryId, setCategoryId] = useState(initialProduct?.categoryId || (categories[0]?.id || ''));
  const [shortDesc, setShortDesc] = useState(initialProduct?.shortDescription || '');
  const [longDesc, setLongDesc] = useState(initialProduct?.longDescription || '');
  const [images, setImages] = useState<string[]>(initialProduct?.images || ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80']);
  const [tags, setTags] = useState<string>(initialProduct?.tags.join(', ') || 'magnet wire, copper, class h');
  
  // Specifications / Attributes Key-Value Array
  const [attributesList, setAttributesList] = useState<{ key: string; value: string }[]>(
    initialProduct?.attributes 
      ? Object.entries(initialProduct.attributes).map(([key, value]) => ({ key, value }))
      : [
          { key: 'Conductor Material', value: 'Electrolytic Copper (Cu ≥ 99.99%)' },
          { key: 'Insulation Type', value: 'Dual-Coat THEIC Polyester + PAI' },
          { key: 'Thermal Class', value: 'Class H (180°C)' },
          { key: 'Standards Compliance', value: 'IEC 60317-13, NEMA MW 35-C' },
        ]
  );

  // Variants
  const [variants, setVariants] = useState<ProductVariant[]>(
    initialProduct?.variants || [
      { id: 'v-1', name: '18 AWG - 20kg Spool', sku: 'VP-MW-18AWG', price: 245.00, stock: 100, attributes: { "Wire Gauge": "18 AWG" } }
    ]
  );

  // Pricing
  const [basePrice, setBasePrice] = useState<number>(initialProduct?.pricing.basePrice || 245);
  const [pricePerUnit, setPricePerUnit] = useState<string>(initialProduct?.pricing.pricePerUnit || 'per spool (20kg)');
  const [moq, setMoq] = useState<number>(initialProduct?.pricing.moq || 1);
  const [tierPricing, setTierPricing] = useState<TierPrice[]>(
    initialProduct?.pricing.tierPricing || [
      { minQty: 1, price: 245 },
      { minQty: 5, price: 230 },
      { minQty: 20, price: 215 },
    ]
  );

  // Status & Display
  const [stock, setStock] = useState<number>(initialProduct?.stock ?? 100);
  const [leadTime, setLeadTime] = useState<string>(initialProduct?.leadTime || 'In stock - Ships in 24 hours');
  const [status, setStatus] = useState<'published' | 'draft' | 'archived'>(initialProduct?.status || 'published');
  const [badge, setBadge] = useState<string>(initialProduct?.badge || 'Best Seller');
  const [cardStyle, setCardStyle] = useState<'detailed' | 'classic' | 'compact' | 'table'>(initialProduct?.cardStyle || 'detailed');
  const [showPrice, setShowPrice] = useState<boolean>(initialProduct?.showPrice ?? true);
  const [isRfqOnly, setIsRfqOnly] = useState<boolean>(initialProduct?.isRfqOnly ?? false);
  const [featured, setFeatured] = useState<boolean>(initialProduct?.featured ?? true);
  const [isNewArrival, setIsNewArrival] = useState<boolean>(initialProduct?.isNewArrival ?? false);

  // SEO
  const [metaTitle, setMetaTitle] = useState(initialProduct?.seo?.metaTitle || '');
  const [metaDesc, setMetaDesc] = useState(initialProduct?.seo?.metaDescription || '');

  const [saving, setSaving] = useState(false);

  // Handlers for dynamic attributes
  const addAttribute = () => setAttributesList([...attributesList, { key: '', value: '' }]);
  const updateAttribute = (idx: number, field: 'key' | 'value', val: string) => {
    const list = [...attributesList];
    list[idx][field] = val;
    setAttributesList(list);
  };
  const removeAttribute = (idx: number) => setAttributesList(attributesList.filter((_, i) => i !== idx));

  // Handlers for variants
  const addVariant = () => {
    setVariants([
      ...variants,
      {
        id: `v-${Date.now()}`,
        name: 'New Gauge Specification',
        sku: `${sku || 'VP'}-VAR-${variants.length + 1}`,
        price: basePrice,
        stock: 50,
        attributes: {},
      }
    ]);
  };
  const updateVariant = (idx: number, field: keyof ProductVariant, val: any) => {
    const list = [...variants];
    list[idx] = { ...list[idx], [field]: val };
    setVariants(list);
  };
  const removeVariant = (idx: number) => setVariants(variants.filter((_, i) => i !== idx));

  // Save submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const attributesObj: Record<string, string> = {};
    attributesList.forEach(a => {
      if (a.key.trim()) attributesObj[a.key.trim()] = a.value.trim();
    });

    const categoryObj = categories.find(c => c.id === categoryId);

    const payload: Partial<Product> = {
      id: initialProduct?.id,
      name,
      sku,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
      brand,
      categoryId,
      categoryName: categoryObj ? categoryObj.name : 'General Electrical',
      shortDescription: shortDesc,
      longDescription: longDesc,
      images: images.filter(Boolean),
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      attributes: attributesObj,
      variants,
      pricing: {
        basePrice,
        pricePerUnit,
        moq,
        tierPricing,
      },
      stock,
      leadTime,
      status,
      badge: badge as any,
      cardStyle,
      showPrice,
      isRfqOnly,
      featured,
      isNewArrival,
      documents: initialProduct?.documents || [
        { title: `Technical Datasheet - ${name}.pdf`, fileUrl: '/docs/spec.pdf', size: '1.4 MB', type: 'PDF' }
      ],
      seo: {
        metaTitle: metaTitle || name,
        metaDescription: metaDesc || shortDesc,
      },
    };

    try {
      const url = isEditing ? `/api/products/${initialProduct.id}` : '/api/products';
      const method = isEditing ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/products');
        router.refresh();
      } else {
        alert('Failed to save product');
      }
    } catch (err) {
      console.error(err);
      alert('Network error while saving product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : isEditing ? 'Update Product' : 'Publish Product'}</span>
          </button>
        </div>
      </div>

      {/* Section 1: Basic Information */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#FA8D00]" />
          <span>Core Identification & Descriptions</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="sm:col-span-2 space-y-1">
            <label className="text-slate-700 font-bold block">Product Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Class H 180°C Dual-Coat Enameled Copper Magnet Wire"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Master SKU *</label>
            <input
              type="text"
              required
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g. VP-MW-180-CU"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-mono focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Manufacturer / Brand</label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Time Engineering CopperTech"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Primary Electrical Category *</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Search Tags (comma separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="magnet wire, class h, 18 awg, iec 60317"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="text-slate-700 font-bold block">Short Summary (Displayed on Catalog Cards)</label>
            <textarea
              rows={2}
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="text-slate-700 font-bold block">Comprehensive Technical Description (HTML Supported)</label>
            <textarea
              rows={5}
              value={longDesc}
              onChange={(e) => setLongDesc(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="text-slate-700 font-bold block">Primary High-Res Image URL</label>
            <input
              type="text"
              value={images[0] || ''}
              onChange={(e) => setImages([e.target.value])}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Technical Specifications & Attributes (Dynamic Key-Value) */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Electrical Parameters & Standards (Key-Value Specs)</span>
            </h2>
            <p className="text-xs text-slate-500">These appear on the comparison table and specification breakdown tab.</p>
          </div>
          <button
            type="button"
            onClick={addAttribute}
            className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-[#FA8D00] text-xs font-bold border border-slate-200 flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Attribute</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {attributesList.map((attr, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Parameter Name (e.g. Breakdown Voltage)"
                value={attr.key}
                onChange={(e) => updateAttribute(idx, 'key', e.target.value)}
                className="w-1/3 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
              <input
                type="text"
                placeholder="Value (e.g. > 8,500 V)"
                value={attr.value}
                onChange={(e) => updateAttribute(idx, 'value', e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => removeAttribute(idx)}
                className="p-2 text-slate-500 hover:text-red-400"
                title="Remove parameter"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Gauges & Dimension Variants */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#FA8D00]" />
              <span>Gauge Variants & Spool Options</span>
            </h2>
            <p className="text-xs text-slate-500">Configure multiple AWG sizes or spool weights for this product.</p>
          </div>
          <button
            type="button"
            onClick={addVariant}
            className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-[#FA8D00] text-xs font-bold border border-slate-200 flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Variant</span>
          </button>
        </div>

        <div className="space-y-3">
          {variants.map((v, idx) => (
            <div key={v.id || idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3 items-center text-xs">
              <input
                type="text"
                placeholder="Variant Name (e.g. 18 AWG - 20kg)"
                value={v.name}
                onChange={(e) => updateVariant(idx, 'name', e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
              <input
                type="text"
                placeholder="Variant SKU"
                value={v.sku}
                onChange={(e) => updateVariant(idx, 'sku', e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
              <input
                type="number"
                placeholder="Price ($)"
                value={v.price}
                onChange={(e) => updateVariant(idx, 'price', parseFloat(e.target.value) || 0)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
              />
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Stock"
                  value={v.stock}
                  onChange={(e) => updateVariant(idx, 'stock', parseInt(e.target.value) || 0)}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => removeVariant(idx)}
                  className="p-1.5 text-slate-500 hover:text-red-400"
                  title="Remove variant"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Pricing, Inventory & Display Settings */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <span>Pricing, Inventory & Card Display Settings</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Base Unit Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={basePrice}
              onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Price Unit Label</label>
            <input
              type="text"
              value={pricePerUnit}
              onChange={(e) => setPricePerUnit(e.target.value)}
              placeholder="per spool (20kg) or per meter"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Minimum Order Quantity (MOQ)</label>
            <input
              type="number"
              min="1"
              value={moq}
              onChange={(e) => setMoq(parseInt(e.target.value) || 1)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Total Warehouse Stock</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(parseInt(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Lead Time Status</label>
            <input
              type="text"
              value={leadTime}
              onChange={(e) => setLeadTime(e.target.value)}
              placeholder="Immediate dispatch"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Card Display Style</label>
            <select
              value={cardStyle}
              onChange={(e) => setCardStyle(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            >
              <option value="detailed">Detailed Specs Card (Recommended)</option>
              <option value="classic">Classic Clean Card</option>
              <option value="compact">Compact Minimal Card</option>
              <option value="table">Table Row View</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Promotional Badge</label>
            <select
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            >
              <option value="">None</option>
              <option value="Best Seller">Best Seller</option>
              <option value="New">New Arrival</option>
              <option value="Hot">Hot Item</option>
              <option value="Custom">Custom Spec</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 font-bold block">Publication Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
            >
              <option value="published">Published (Live)</option>
              <option value="draft">Draft (Hidden)</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="space-y-1 flex items-center pt-5">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700">
              <input
                type="checkbox"
                checked={showPrice}
                onChange={(e) => setShowPrice(e.target.checked)}
                className="w-4 h-4 rounded text-sky-600 bg-slate-50 border-slate-200"
              />
              <span>Display Price Publicly</span>
            </label>
          </div>

          <div className="space-y-1 flex items-center pt-5">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 bg-slate-50 border-slate-200"
              />
              <span className="text-amber-400 font-bold">✨ Feature in New Arrivals Shelf</span>
            </label>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-700 text-xs font-semibold"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : isEditing ? 'Update Product' : 'Publish Product'}</span>
        </button>
      </div>
    </form>
  );
}

