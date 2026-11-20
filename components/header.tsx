'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandingSettings, MenuItem } from '@/lib/types';
import { useRFQ } from '@/context/rfq-context';
import { useCompare } from '@/context/compare-context';
import { useLanguage } from '@/context/language-context';
import { 
  Zap, 
  Phone, 
  Mail, 
  MessageSquare, 
  Search, 
  Scale, 
  FileCheck, 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  ShieldAlert, 
  Settings, 
  ArrowRight 
} from 'lucide-react';

interface HeaderProps {
  settings: BrandingSettings;
  menuItems?: MenuItem[];
}

export function Header({ settings, menuItems = [] }: HeaderProps) {
  const pathname = usePathname();
  const { totalItems, setIsOpen: setRfqOpen } = useRFQ();
  const { compareList } = useCompare();
  const { language, setLanguage, t } = useLanguage();
  
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = menuItems.length > 0 ? menuItems : [
    { id: '1', menuLocation: 'header' as const, label: 'Home', url: '/', order: 1 },
    { id: '2', menuLocation: 'header' as const, label: 'Products', url: '/products', order: 2, badge: 'Catalog' },
    { id: '3', menuLocation: 'header' as const, label: 'Categories', url: '/categories', order: 3 },
    { id: '4', menuLocation: 'header' as const, label: 'Services', url: '/services', order: 4 },
    { id: '5', menuLocation: 'header' as const, label: 'Projects', url: '/projects', order: 5 },
    { id: '6', menuLocation: 'header' as const, label: 'Technical Blog', url: '/blog', order: 6 },
    { id: '7', menuLocation: 'header' as const, label: 'About Us', url: '/about', order: 7 },
    { id: '8', menuLocation: 'header' as const, label: 'Contact', url: '/contact', order: 8 },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const isSticky = settings.headerStyle === 'sticky';

  return (
    <header className={`w-full z-40 transition-all ${isSticky ? 'sticky top-0 bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'}`}>
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Contact Left */}
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a 
              href={`tel:${settings.contactInfo.phone}`} 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>{settings.contactInfo.phone}</span>
            </a>
            <a 
              href={`mailto:${settings.contactInfo.email}`} 
              className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>{settings.contactInfo.email}</span>
            </a>
            <a 
              href={`https://wa.me/${settings.contactInfo.whatsapp.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>24/7 WhatsApp RFQ Desk</span>
            </a>
          </div>

          {/* Controls Right */}
          <div className="flex items-center gap-3 text-[11px] sm:text-xs">
            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-slate-300 hover:text-white py-1">
                <Globe className="w-3.5 h-3.5 text-sky-400" />
                <span className="uppercase font-semibold">{language}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-white text-gray-800 shadow-xl rounded-lg py-1 border border-gray-100 min-w-[120px] z-50">
                <button 
                  onClick={() => setLanguage('en')}
                  className={`w-full text-left px-3 py-1.5 hover:bg-sky-50 text-xs flex items-center justify-between ${language === 'en' ? 'font-bold text-sky-600' : ''}`}
                >
                  English <span>🇺🇸</span>
                </button>
                <button 
                  onClick={() => setLanguage('de')}
                  className={`w-full text-left px-3 py-1.5 hover:bg-sky-50 text-xs flex items-center justify-between ${language === 'de' ? 'font-bold text-sky-600' : ''}`}
                >
                  Deutsch <span>🇩🇪</span>
                </button>
                <button 
                  onClick={() => setLanguage('es')}
                  className={`w-full text-left px-3 py-1.5 hover:bg-sky-50 text-xs flex items-center justify-between ${language === 'es' ? 'font-bold text-sky-600' : ''}`}
                >
                  Español <span>🇪🇸</span>
                </button>
                <button 
                  onClick={() => setLanguage('ar')}
                  className={`w-full text-left px-3 py-1.5 hover:bg-sky-50 text-xs flex items-center justify-between ${language === 'ar' ? 'font-bold text-sky-600' : ''}`}
                >
                  العربية <span>🇦🇪</span>
                </button>
              </div>
            </div>

            <span className="text-slate-600">|</span>

            {/* Currency */}
            <span className="font-mono text-slate-400">{settings.currency} ({settings.currencySymbol})</span>

            <span className="text-slate-600">|</span>

            {/* Admin Shortcut */}
            <Link 
              href="/admin" 
              className="px-2.5 py-0.5 rounded bg-sky-500/20 hover:bg-sky-500/30 text-sky-400 font-semibold flex items-center gap-1 transition-colors"
            >
              <Settings className="w-3 h-3" />
              <span>Admin Panel</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-[#001F58] flex items-center justify-center text-[#ECAA32] border border-[#ECAA32]/40 shadow-md group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22v-9" />
              <path d="M12 13a5 5 0 0 0 5-5c0-4-5-6-5-6s-5 2-5 6a5 5 0 0 0 5 5z" fill="#ECAA32" fillOpacity="0.3" />
              <path d="M7 16c-2 0-3-1-3-3 0-3 3-5 5-5" />
              <path d="M17 16c2 0 3-1 3-3 0-3-3-5-5-5" />
            </svg>
          </div>
          <div>
            <span className="text-lg sm:text-xl font-black text-[#001F58] tracking-tight leading-none block">
              {settings.companyName}
            </span>
            <span className="text-[10px] text-slate-500 tracking-wider font-semibold uppercase block truncate max-w-[200px] sm:max-w-none">
              Savings & Credit Cooperative
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-700">
          {navLinks.map((link) => {
            const isActive = pathname === link.url;
            return (
              <Link 
                key={link.id} 
                href={link.url}
                className={`relative py-1 hover:text-[#001F58] transition-colors flex items-center gap-1.5 ${
                  isActive ? 'text-[#001F58] font-black' : ''
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#E7F4FC] text-[#001F58] border border-sky-200">
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#001F58] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Download App, Search, Compare, RFQ Cart, Mobile Menu) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Download Our App Button (Featured in Attached Image) */}
          <Link
            href="/pages/mobile-app"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-sm transition-all"
          >
            <span>Download Our App</span>
          </Link>

          {/* Search Trigger */}
          <button 
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 rounded-xl text-gray-600 hover:text-sky-600 hover:bg-sky-50 transition-colors border border-gray-200"
            title="Search products and specifications"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Compare Button */}
          {mounted && compareList.length > 0 && (
            <Link
              href="/compare"
              className="p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="Compare selected products"
            >
              <Scale className="w-4 h-4" />
              <span className="hidden sm:inline">Compare</span>
              <span className="w-4 h-4 rounded-full bg-sky-600 text-white text-[10px] flex items-center justify-center font-bold">
                {compareList.length}
              </span>
            </Link>
          )}

          {/* RFQ Inquiry Cart Button */}
          <button
            onClick={() => setRfqOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-[#001F58] hover:bg-[#00153D] text-[#ECAA32] border border-[#ECAA32]/40 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all"
          >
            <FileCheck className="w-4 h-4" />
            <span className="hidden sm:inline">RFQ Schedule</span>
            <span className="w-5 h-5 rounded-full bg-white text-[#001F58] text-xs flex items-center justify-center font-extrabold shadow-sm">
              {mounted ? totalItems : 0}
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 xl:hidden border border-gray-200"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Live Search Bar */}
      {searchOpen && (
        <div className="bg-slate-50 border-t border-b border-gray-200 py-3 px-4 shadow-inner">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search className="w-5 h-5 text-gray-400 absolute left-4" />
              <input 
                type="text"
                placeholder="Search magnet wire gauges (18 AWG, Class H), XLPE cables, motors, 1000kVA transformers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full pl-11 pr-24 py-2.5 rounded-xl border border-gray-300 bg-white shadow-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-200 focus:outline-none text-sm text-gray-900"
              />
              <button 
                type="submit"
                className="absolute right-2 px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors"
              >
                Search
              </button>
            </form>
            <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] text-gray-500">
              <span className="font-medium">Quick searches:</span>
              <Link href="/products?search=18+AWG" className="px-2 py-0.5 rounded bg-gray-200 hover:bg-sky-100 hover:text-sky-700">18 AWG Magnet Wire</Link>
              <Link href="/products?search=XLPE" className="px-2 py-0.5 rounded bg-gray-200 hover:bg-sky-100 hover:text-sky-700">Armored Cable</Link>
              <Link href="/products?search=Transformer" className="px-2 py-0.5 rounded bg-gray-200 hover:bg-sky-100 hover:text-sky-700">1000 kVA Transformer</Link>
              <Link href="/products?search=ACB" className="px-2 py-0.5 rounded bg-gray-200 hover:bg-sky-100 hover:text-sky-700">Air Circuit Breaker</Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-200 px-4 py-6 shadow-xl space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.url}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 px-3 rounded-lg text-sm font-semibold flex items-center justify-between ${
                  pathname === link.url ? 'bg-sky-50 text-sky-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-gray-100 space-y-3">
            <Link
              href="/rfq"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-sky-600 text-white font-bold text-xs flex items-center justify-center gap-2"
            >
              <FileCheck className="w-4 h-4" />
              <span>Submit Formal RFQ Quote ({mounted ? totalItems : 0})</span>
            </Link>

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-50"
            >
              <Settings className="w-4 h-4 text-sky-600" />
              <span>Admin Management Dashboard</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

