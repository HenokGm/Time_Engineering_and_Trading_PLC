'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  HomePageSection, 
  Product, 
  Category, 
  BlogPost, 
  BrandingSettings 
} from '@/lib/types';
import { ProductCard } from '@/components/product-card';
import { 
  Zap, 
  ShieldCheck, 
  FileText, 
  TrendingDown, 
  PhoneCall, 
  Scissors, 
  ArrowRight, 
  Award, 
  Boxes, 
  Globe, 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Check, 
  Cable, 
  Layers, 
  Cpu, 
  ShieldAlert, 
  Wrench, 
  Droplets, 
  Send,
  Sparkles,
  Bell,
  Pin
} from 'lucide-react';

interface HomePageSectionsProps {
  sections: HomePageSection[];
  products: Product[];
  categories: Category[];
  posts: BlogPost[];
  settings: BrandingSettings;
}

export function HomePageRenderer({
  sections,
  products,
  categories,
  posts,
  settings,
}: HomePageSectionsProps) {
  // Sort sections by order and only render enabled sections
  const activeSections = [...sections]
    .filter(s => s.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-0">
      {activeSections.map((section) => {
        switch (section.type) {
          case 'hero':
            return <HeroSection key={section.id} section={section} />;
          case 'trust_bar':
            return <TrustBarSection key={section.id} section={section} />;
          case 'featured_categories':
            return <FeaturedCategoriesSection key={section.id} section={section} categories={categories} />;
          case 'featured_products':
            return <FeaturedProductsSection key={section.id} section={section} products={products} settings={settings} />;
          case 'new_arrivals':
            return <NewArrivalsSection key={section.id} section={section} products={products} settings={settings} />;
          case 'why_choose_us':
            return <WhyChooseUsSection key={section.id} section={section} />;
          case 'category_showcase':
            return <CategoryShowcaseSection key={section.id} section={section} categories={categories} products={products} settings={settings} />;
          case 'promo_strip':
            return <PromoStripSection key={section.id} section={section} />;
          case 'testimonials':
            return <TestimonialsSection key={section.id} section={section} />;
          case 'news_announcements':
            return <NewsAnnouncementsSection key={section.id} section={section} posts={posts} />;
          case 'latest_blog':
            return <LatestBlogSection key={section.id} section={section} posts={posts} />;
          case 'cta_strip':
            return <CTAStripSection key={section.id} section={section} settings={settings} />;
          case 'newsletter':
            return <NewsletterSection key={section.id} section={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}

/* 1. Hero Banner Slider Section */
function HeroSection({ section }: { section: HomePageSection }) {
  const slides = section.config?.slides || [];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, section.config?.interval || 6000);
    return () => clearInterval(timer);
  }, [slides.length, section.config?.interval]);

  if (slides.length === 0) return null;
  const slide = slides[currentSlide];

  return (
    <section className="relative bg-slate-950 text-white overflow-hidden py-16 md:py-24 border-b border-slate-800">
      {/* Background Graphic Patterns */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold tracking-wide uppercase">
              <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>{slide.tag}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              {slide.heading}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {slide.description}
            </p>

            {slide.stats && (
              <div className="text-xs sm:text-sm font-mono text-sky-400 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800 inline-block">
                ⚡ {slide.stats}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href={slide.ctaPrimaryLink || '/products'}
                className="px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-bold text-sm shadow-lg shadow-sky-600/30 transition-all flex items-center gap-2"
              >
                <span>{slide.ctaPrimaryText || 'Explore Products'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={slide.ctaSecondaryLink || '/rfq'}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-sm transition-all"
              >
                <span>{slide.ctaSecondaryText || 'Request RFQ Quote'}</span>
              </Link>
            </div>
          </div>

          {/* Media / Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl aspect-[4/3] bg-slate-900">
              <img
                src={slide.image}
                alt={slide.heading}
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Slide Navigation Dots */}
            {slides.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                {slides.map((_: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === currentSlide ? 'w-8 bg-sky-500' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 2. Trust Bar Section */
function TrustBarSection({ section }: { section: HomePageSection }) {
  const stats = section.config?.stats || [];
  const iconMap: Record<string, any> = { Award, Boxes, Globe, Clock, ShieldCheck, Zap };

  const clients = [
    { name: "Ethiopian Electric Power (EEP)", short: "EEP", type: "National Grid & Generation" },
    { name: "Ethiopian Electric Utility (EEU)", short: "EEU", type: "Distribution Substations" },
    { name: "Mugher Cement Enterprise", short: "MUGHER", type: "Heavy Industrial Machinery" },
    { name: "Metals & Engineering Corp", short: "METEC", type: "Manufacturing & Heavy Industry" },
    { name: "Ethiopian Sugar Industry Group", short: "SUGAR GROUP", type: "Agro-Industrial Pumping" },
    { name: "Ethio Telecom Power Division", short: "ETHIO TELECOM", type: "Critical Power & Infrastructure" },
    { name: "Dashen Breweries Engineering", short: "DASHEN", type: "Automated Bottling & Drives" },
  ];

  return (
    <section className="bg-slate-900 text-white py-10 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Production & Response Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((item: any, idx: number) => {
            const IconComponent = iconMap[item.icon] || Award;
            return (
              <div key={idx} className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#FA8D00]/10 text-[#FA8D00] border border-[#FA8D00]/20 flex-shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">{item.value}</div>
                  <div className="text-xs font-semibold text-slate-300">{item.label}</div>
                  {item.description && (
                    <div className="text-[11px] text-slate-500 hidden sm:block">{item.description}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Industrial Client Trust Strip */}
        <div className="pt-8 border-t border-slate-800/80">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-[#FA8D00] block">
                Trusted Industrial Partners in Ethiopia
              </span>
              <p className="text-xs text-slate-400">
                Supplying certified magnet wire, power cables, and transformers to Ethiopia&apos;s critical infrastructure
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">IEC Certified</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">NEMA MW 35</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">ISO 9001:2015</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {clients.map((client, idx) => (
              <div 
                key={idx}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-[#FA8D00]/50 hover:bg-slate-800/50 transition-all text-center group"
              >
                <div className="font-extrabold text-white text-xs tracking-tight group-hover:text-[#FA8D00] transition-colors">
                  {client.short}
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5" title={client.name}>
                  {client.name}
                </div>
                <div className="text-[9px] text-slate-500 mt-1 uppercase tracking-wider">
                  {client.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. Featured Categories Section */
function FeaturedCategoriesSection({ 
  section, 
  categories 
}: { 
  section: HomePageSection; 
  categories: Category[];
}) {
  const iconMap: Record<string, any> = { Zap, Droplets, Cable, Layers, Cpu, ShieldAlert, Wrench };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Electrical Divisions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="text-gray-600 text-sm sm:text-base mt-3">
              {section.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.slice(0, 6).map((cat) => {
            const IconComp = iconMap[cat.icon || 'Zap'] || Zap;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group relative rounded-2xl border border-gray-200 overflow-hidden bg-white hover:border-sky-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="aspect-video relative overflow-hidden bg-gray-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                    <div className="p-2 rounded-lg bg-sky-600 text-white shadow-md">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-lg">{cat.name}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:text-sky-700">
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 4. Featured Products Section */
function FeaturedProductsSection({
  section,
  products,
  settings,
}: {
  section: HomePageSection;
  products: Product[];
  settings: BrandingSettings;
}) {
  const displayProducts = products.filter(p => p.featured || p.badge === 'Best Seller').slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-slate-50 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              Direct From Manufacturer
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-2xl">
                {section.subtitle}
              </p>
            )}
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 hover:border-sky-500 bg-white hover:text-sky-600 font-bold text-xs shadow-sm transition-colors"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currencySymbol={settings.currencySymbol}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5. Why Choose Us Section */
function WhyChooseUsSection({ section }: { section: HomePageSection }) {
  const items = section.config?.items || [];
  const iconMap: Record<string, any> = { ShieldCheck, Zap, FileText, TrendingDown, PhoneCall, Scissors };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Industrial Quality Assurance
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="text-gray-600 text-sm sm:text-base mt-3">
              {section.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item: any, idx: number) => {
            const IconComp = iconMap[item.icon] || ShieldCheck;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl border border-gray-100 bg-slate-50 hover:bg-white hover:border-sky-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors flex items-center justify-center mb-5 shadow-sm">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 6. Category Showcase Section */
function CategoryShowcaseSection({
  section,
  categories,
  products,
  settings,
}: {
  section: HomePageSection;
  categories: Category[];
  products: Product[];
  settings: BrandingSettings;
}) {
  const [activeCatId, setActiveCatId] = useState(categories[0]?.id || '');
  const filteredProducts = products.filter(p => p.categoryId === activeCatId).slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block mb-2">
            Engineering Selector
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="text-slate-400 text-sm mt-3">
              {section.subtitle}
            </p>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCatId(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCatId === cat.id
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Tab Products Showcase */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currencySymbol={settings.currencySymbol}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-sm">
            Select a category above or view all products in the catalog.
          </div>
        )}
      </div>
    </section>
  );
}

/* 7. Promotional Countdown Banner */
function PromoStripSection({ section }: { section: HomePageSection }) {
  const config = section.config || {};
  return (
    <section className="bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-950 text-white py-14 border-y border-sky-800/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl text-center lg:text-left">
          {config.badge && (
            <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider inline-block">
              {config.badge}
            </span>
          )}
          <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {config.heading}
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {config.subheading}
          </p>
          {config.discountHighlight && (
            <div className="text-xs font-bold text-emerald-400 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700 inline-block">
              ✓ {config.discountHighlight}
            </div>
          )}
        </div>

        <div className="flex-shrink-0">
          <Link
            href={config.buttonLink || '/rfq'}
            className="px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-400/20 transition-all flex items-center gap-2"
          >
            <span>{config.buttonText || 'Request Contract Quote'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 8. Testimonials Section */
function TestimonialsSection({ section }: { section: HomePageSection }) {
  const testimonials = section.config?.testimonials || [];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
            Client Verification
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {section.title}
          </h2>
          {section.subtitle && (
            <p className="text-gray-600 text-sm mt-3">
              {section.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t: any, idx: number) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl border border-gray-200 bg-slate-50/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                <div className="text-xs text-sky-600 font-medium">{t.role}</div>
                <div className="text-[11px] text-gray-500 font-medium">{t.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9. Latest Technical Blog Section */
function LatestBlogSection({ section, posts }: { section: HomePageSection; posts: BlogPost[] }) {
  return (
    <section className="py-16 md:py-24 bg-slate-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              Engineering Knowledge Base
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="text-gray-600 text-sm mt-2 max-w-2xl">
                {section.subtitle}
              </p>
            )}
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 hover:border-sky-500 bg-white hover:text-sky-600 font-bold text-xs shadow-sm transition-colors"
          >
            <span>All Technical Articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <div 
              key={post.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-sky-400 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-900/80 text-white backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] text-gray-400 mb-1">{post.readTime}</div>
                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-bold text-gray-900 hover:text-sky-600 line-clamp-2 text-base transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{post.author.split(',')[0]}</span>
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="text-xs font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1"
                  >
                    Read Guide <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 10. Call-to-Action Strip */
function CTAStripSection({ 
  section, 
  settings 
}: { 
  section: HomePageSection; 
  settings: BrandingSettings; 
}) {
  const config = section.config || {};
  return (
    <section className="bg-slate-900 text-white py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 text-center max-w-3xl mx-auto space-y-6">
        <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {section.title}
        </h2>
        {section.subtitle && (
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {section.subtitle}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href={config.primaryButtonLink || '/rfq'}
            className="px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm shadow-lg shadow-sky-600/30 transition-all flex items-center gap-2"
          >
            <span>{config.primaryButtonText || 'Submit Project RFQ'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={config.secondaryButtonLink || `https://wa.me/${settings.contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 font-bold text-sm transition-all"
          >
            {config.secondaryButtonText || 'Talk to Engineer on WhatsApp'}
          </a>
        </div>
      </div>
    </section>
  );
}

/* 11. Newsletter Section */
function NewsletterSection({ section }: { section: HomePageSection }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="bg-sky-600 text-white py-12">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <h3 className="text-2xl font-black">{section.title}</h3>
        {section.subtitle && <p className="text-sky-100 text-xs sm:text-sm">{section.subtitle}</p>}
        {subscribed ? (
          <div className="p-3 bg-white/20 rounded-xl text-white font-bold text-sm inline-block">
            ✓ Thank you! You will receive our monthly copper market and engineering updates.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              placeholder="Enter your engineering work email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm text-gray-900 focus:outline-none shadow-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors shadow-sm flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Subscribe</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* 12. New Arrivals Section */
function NewArrivalsSection({
  section,
  products,
  settings,
}: {
  section: HomePageSection;
  products: Product[];
  settings: BrandingSettings;
}) {
  const newArrivals = products.filter(p => p.isNewArrival || p.badge === 'New');
  const displayProducts = newArrivals.length > 0 ? newArrivals.slice(0, 4) : products.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-[#FDF7EB]/60 border-y border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECAA32] text-[#001F58] text-[11px] font-black uppercase tracking-wider mb-2.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 fill-[#001F58]" />
              <span>New Arrivals 2026</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#001F58] tracking-tight">
              {section.title || 'New Arrivals & Innovations'}
            </h2>
            {section.subtitle && (
              <p className="text-slate-600 text-sm mt-2 max-w-2xl">
                {section.subtitle}
              </p>
            )}
          </div>
          <Link
            href="/products?filter=new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#001F58] text-[#ECAA32] border border-[#ECAA32]/40 font-bold text-xs shadow-md hover:bg-[#00153D] transition"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              currencySymbol={settings.currencySymbol}
              styleOverride="detailed"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* 13. News & Announcements Section */
function NewsAnnouncementsSection({
  section,
  posts,
}: {
  section: HomePageSection;
  posts: BlogPost[];
}) {
  const announcements = posts.filter(p => p.isAnnouncement || p.isPinned);
  const displayPosts = announcements.length > 0 ? announcements.slice(0, 3) : posts.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7F4FC] text-[#001F58] border border-sky-200 text-[11px] font-bold uppercase tracking-wider mb-2.5">
              <Bell className="w-3.5 h-3.5 text-[#ECAA32]" />
              <span>Official Communications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#001F58] tracking-tight">
              {section.title || 'News & Announcements'}
            </h2>
            {section.subtitle && (
              <p className="text-slate-600 text-sm mt-2 max-w-2xl">
                {section.subtitle}
              </p>
            )}
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#001F58] text-[#ECAA32] border border-[#ECAA32]/40 font-bold text-xs shadow-md hover:bg-[#00153D] transition"
          >
            <span>All Press & Disclosures</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {post.isPinned ? (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-[#ECAA32] text-[#001F58] shadow-sm flex items-center gap-1">
                      <Pin className="w-3 h-3 fill-[#001F58]" />
                      <span>Important Notice</span>
                    </span>
                  ) : post.isAnnouncement ? (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-[#001F58] text-[#ECAA32] border border-[#ECAA32]/40 shadow-sm">
                      Announcement
                    </span>
                  ) : null}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-[11px] text-slate-500 font-medium">
                    <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#001F58] group-hover:text-amber-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
                <span className="text-[11px] font-semibold text-slate-400">
                  {post.category}
                </span>
                <Link
                  href="/news"
                  className="text-xs font-bold text-[#001F58] group-hover:text-[#ECAA32] flex items-center gap-1 transition-colors"
                >
                  <span>Read Notice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

