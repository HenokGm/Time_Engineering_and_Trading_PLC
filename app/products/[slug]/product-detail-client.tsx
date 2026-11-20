'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product, ProductVariant, BrandingSettings } from '@/lib/types';
import { useRFQ } from '@/context/rfq-context';
import { useCompare } from '@/context/compare-context';
import { ProductCard } from '@/components/product-card';
import { formatCurrency } from '@/lib/utils';
import { 
  Zap, 
  ChevronRight, 
  Plus, 
  Minus, 
  FileDown, 
  ShieldCheck, 
  Scale, 
  Clock, 
  Boxes, 
  Send, 
  Share2, 
  Check, 
  HelpCircle, 
  FileText, 
  PhoneCall, 
  Sparkles 
} from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  settings: BrandingSettings;
}

export function ProductDetailClient({
  product,
  relatedProducts,
  settings,
}: ProductDetailClientProps) {
  const { addToRFQ } = useRFQ();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  // Active image
  const [activeImage, setActiveImage] = useState<string>(product.images[0] || '');
  
  // Selected variant
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants && product.variants.length > 0 ? product.variants[0] : undefined
  );

  // Quantity
  const [quantity, setQuantity] = useState<number>(product.pricing.moq || 1);

  // Tab state: 'specs' | 'description' | 'docs' | 'inquiry'
  const [activeTab, setActiveTab] = useState<'specs' | 'description' | 'docs' | 'inquiry'>('specs');

  // Quick inquiry form
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryCompany, setInquiryCompany] = useState('');
  const [inquiryMsg, setInquiryMsg] = useState(`Requesting formal quotation & delivery schedule for ${product.name} (SKU: ${selectedVariant ? selectedVariant.sku : product.sku}).`);
  const [inquirySent, setInquirySent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const inCompare = mounted ? isInCompare(product.id) : false;

  const currentPrice = selectedVariant ? selectedVariant.price : product.pricing.basePrice;
  const currentSKU = selectedVariant ? selectedVariant.sku : product.sku;
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;

  const handleAddRFQ = () => {
    addToRFQ(product, selectedVariant, quantity);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'product_inquiry',
          customerName: inquiryName,
          email: inquiryEmail,
          company: inquiryCompany,
          message: inquiryMsg,
          items: [{
            productId: product.id,
            productName: product.name,
            sku: currentSKU,
            quantity: quantity,
            selectedVariant: selectedVariant?.name,
          }],
        }),
      });
      if (res.ok) {
        setInquirySent(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      {/* Schema.org JSON-LD for Rich SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": product.images,
            "description": product.shortDescription,
            "sku": currentSKU,
            "brand": {
              "@type": "Brand",
              "name": product.brand,
            },
            "offers": {
              "@type": "Offer",
              "priceCurrency": settings.currency,
              "price": currentPrice,
              "availability": currentStock > 0 ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
            },
          }),
        }}
      />

      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-sky-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href="/products" className="hover:text-sky-600 transition-colors">Products</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href={`/products?category=${product.categoryId}`} className="hover:text-sky-600 transition-colors">
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="font-semibold text-gray-800 truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Hero Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm mb-12">
          {/* Gallery Left (5 Columns) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 shadow-inner">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md text-xs font-bold bg-sky-600 text-white shadow-md">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Thumbnail Carousel */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-18 h-18 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      activeImage === img ? 'border-sky-600 shadow-md scale-105' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx + 1}`} className="w-16 h-16 object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Quality Certifications Bar */}
            <div className="bg-slate-50 p-4 rounded-xl border border-gray-100 flex items-center justify-between text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span className="font-semibold text-gray-900">100% Tested & Certified</span>
              </div>
              <span className="text-gray-400">IEC 60317 & RoHS</span>
            </div>
          </div>

          {/* Details & Actions Right (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              {/* Manufacturer & SKU */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                <span className="font-bold text-sky-600 uppercase tracking-wider">{product.brand}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-gray-400">SKU: {currentSKU}</span>
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1 text-gray-500 hover:text-sky-600 transition-colors"
                    title="Share product link"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedLink ? 'Copied!' : 'Share'}</span>
                  </button>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-snug">
                {product.name}
              </h1>

              {/* Short Description */}
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Variant / Gauge Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-6 pt-5 border-t border-gray-100">
                  <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                    Select Wire Gauge / Dimension Specification:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => {
                          setSelectedVariant(variant);
                        }}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          selectedVariant?.id === variant.id
                            ? 'border-sky-600 bg-sky-50/70 shadow-sm ring-1 ring-sky-600'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-gray-900 mb-1">
                          <span>{variant.name}</span>
                          {product.showPrice && (
                            <span className="text-sky-700">
                              {formatCurrency(variant.price, "USD", settings.currencySymbol)}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-gray-500 font-mono">
                          SKU: {variant.sku} • Stock: {variant.stock}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Industrial Tier Pricing Table */}
              {product.pricing.tierPricing && product.pricing.tierPricing.length > 0 && product.showPrice && (
                <div className="mt-5 p-4 bg-slate-50 rounded-2xl border border-gray-200">
                  <div className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Direct Tiered Volume Discounts</span>
                    <span className="text-[11px] text-sky-600 font-medium">B2B Commercial Rate</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                    {product.pricing.tierPricing.map((tier, idx) => (
                      <div key={idx} className="p-2 bg-white rounded-xl border border-gray-100 shadow-xs">
                        <div className="text-gray-500 text-[11px]">≥ {tier.minQty} units</div>
                        <div className="font-extrabold text-gray-900 text-sm mt-0.5">
                          {formatCurrency(tier.price, "USD", settings.currencySymbol)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Price & Action Box */}
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                {product.showPrice ? (
                  <div>
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider block">UnitPrice</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-gray-900">
                        {formatCurrency(currentPrice, "USD", settings.currencySymbol)}
                      </span>
                      <span className="text-sm font-semibold text-gray-500">/{product.pricing.pricePerUnit}</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider block">Quotation Mode</span>
                    <span className="text-sm font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-md inline-block">
                      Project RFQ / Custom Spec
                    </span>
                  </div>
                )}

                {/* Stock & Lead Time */}
                <div className="text-right text-xs">
                  <div className="flex items-center gap-1.5 justify-end font-bold">
                    <span className={`w-2 h-2 rounded-full ${currentStock > 0 ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span className={currentStock > 0 ? 'text-emerald-700' : 'text-amber-700'}>
                      {currentStock > 0 ? `${currentStock} In Stock` : 'Factory Built-To-Order'}
                    </span>
                  </div>
                  <div className="text-gray-500 text-[11px] mt-0.5">{product.leadTime}</div>
                </div>
              </div>

              {/* Quantity Selector + Add to RFQ */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(product.pricing.moq || 1, quantity - 1))}
                    className="p-3 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min={product.pricing.moq || 1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(product.pricing.moq || 1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center text-sm font-black focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddRFQ}
                  className="flex-1 py-3 px-6 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to RFQ Schedule ({quantity} units)</span>
                </button>

                <button
                  onClick={() => {
                    if (inCompare) removeFromCompare(product.id);
                    else addToCompare(product);
                  }}
                  className={`p-3 rounded-xl border transition-colors flex items-center justify-center ${
                    inCompare ? 'bg-sky-600 border-sky-600 text-white' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                  title="Compare with another electrical product"
                >
                  <Scale className="w-5 h-5" />
                </button>
              </div>

              {/* Direct WhatsApp or Engineer Inquiry */}
              <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                <span>MOQ: {product.pricing.moq || 1} unit(s)</span>
                <button
                  onClick={() => setActiveTab('inquiry')}
                  className="font-semibold text-sky-600 hover:underline flex items-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Ask an Electrical Engineer</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Details Tabs Section */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden mb-16">
          {/* Tab Headers */}
          <div className="flex border-b border-gray-200 overflow-x-auto bg-gray-50/50">
            <button
              onClick={() => setActiveTab('specs')}
              className={`py-4 px-6 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'specs'
                  ? 'border-sky-600 text-sky-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Technical Specifications</span>
            </button>

            <button
              onClick={() => setActiveTab('description')}
              className={`py-4 px-6 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'description'
                  ? 'border-sky-600 text-sky-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Full Description & Compliance</span>
            </button>

            <button
              onClick={() => setActiveTab('docs')}
              className={`py-4 px-6 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'docs'
                  ? 'border-sky-600 text-sky-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <FileDown className="w-4 h-4" />
              <span>Datasheets & Downloads ({product.documents?.length || 0})</span>
            </button>

            <button
              onClick={() => setActiveTab('inquiry')}
              className={`py-4 px-6 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'inquiry'
                  ? 'border-sky-600 text-sky-600 bg-white'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Direct Quote Inquiry</span>
            </button>
          </div>

          {/* Tab Body */}
          <div className="p-6 sm:p-8">
            {/* Specs Tab */}
            {activeTab === 'specs' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900">Engineering Parameters & Material Data</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {Object.entries(product.attributes).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2.5 border-b border-gray-100 text-xs sm:text-sm">
                      <span className="font-medium text-gray-500">{key}</span>
                      <span className="font-bold text-gray-900 text-right">{value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between py-2.5 border-b border-gray-100 text-xs sm:text-sm">
                    <span className="font-medium text-gray-500">Standard Pack Size</span>
                    <span className="font-bold text-gray-900 text-right">{product.pricing.pricePerUnit}</span>
                  </div>
                  <div className="flex justify-between py-2.5 border-b border-gray-100 text-xs sm:text-sm">
                    <span className="font-medium text-gray-500">Lead Time</span>
                    <span className="font-bold text-gray-900 text-right">{product.leadTime}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Description Tab */}
            {activeTab === 'description' && (
              <div 
                className="prose prose-sm sm:prose max-w-none text-gray-700 leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: product.longDescription }}
              />
            )}

            {/* Documents & Datasheets Tab */}
            {activeTab === 'docs' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900">Downloadable Technical Documents</h3>
                <p className="text-xs text-gray-500">
                  Certified mill test certificates (MTC), dielectric withstand curves, and dimensions CAD drawings.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.documents && product.documents.length > 0 ? (
                    product.documents.map((doc, idx) => (
                      <div 
                        key={idx}
                        className="p-4 rounded-2xl border border-gray-200 bg-slate-50 flex items-center justify-between gap-4 hover:border-sky-300 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs">
                            PDF
                          </div>
                          <div>
                            <div className="text-xs font-bold text-gray-900 line-clamp-1">{doc.title}</div>
                            <div className="text-[11px] text-gray-400">{doc.size} • Verified Factory Document</div>
                          </div>
                        </div>
                        <a
                          href={doc.fileUrl}
                          download
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`Downloading verified technical datasheet: ${doc.title}`);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs flex items-center gap-1 transition-colors flex-shrink-0"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-500">Standard technical datasheet available upon RFQ request.</div>
                  )}
                </div>
              </div>
            )}

            {/* Direct Quote Inquiry Tab */}
            {activeTab === 'inquiry' && (
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900">Direct Engineering Inquiry</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Receive an immediate technical confirmation and price quote for {product.name}.
                  </p>
                </div>

                {inquirySent ? (
                  <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                    <div className="w-12 h-12 bg-emerald-600 text-white rounded-full mx-auto flex items-center justify-center">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-emerald-900 text-base">Inquiry Submitted Successfully</h4>
                    <p className="text-xs text-emerald-700">
                      Our electrical sales engineer has received your inquiry for SKU: {currentSKU} and will contact you via email shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Corporate Email *</label>
                        <input
                          type="email"
                          required
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="j.doe@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Company / Facility Name</label>
                      <input
                        type="text"
                        value={inquiryCompany}
                        onChange={(e) => setInquiryCompany(e.target.value)}
                        placeholder="e.g. Pacific Electric & Motors"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Project Details / Quantities</label>
                      <textarea
                        rows={3}
                        required
                        value={inquiryMsg}
                        onChange={(e) => setInquiryMsg(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Sending Request...' : 'Send Inquiry to Engineering Desk'}</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Equipment Section */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              Complementary Electrical Equipment & Materials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  currencySymbol={settings.currencySymbol}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

