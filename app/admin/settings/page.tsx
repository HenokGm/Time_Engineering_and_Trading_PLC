'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BrandingSettings } from '@/lib/types';
import { 
  Sliders, 
  Palette, 
  Type, 
  Phone, 
  Globe, 
  ShieldAlert, 
  Save, 
  Check, 
  ExternalLink, 
  RefreshCw, 
  Layout, 
  DollarSign, 
  Layers 
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<BrandingSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'theme' | 'general' | 'contact' | 'commerce' | 'maintenance'>('theme');

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleChange = (field: keyof BrandingSettings, value: any) => {
    if (!settings) return;
    setSettings({
      ...settings,
      [field]: value,
    });
  };

  const handleContactChange = (field: keyof BrandingSettings['contactInfo'], value: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      contactInfo: {
        ...settings.contactInfo,
        [field]: value,
      },
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSavedSuccess(false);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        const updated = await res.json();
        setSettings(updated);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-slate-500">
        <RefreshCw className="w-6 h-6 animate-spin mr-2 text-[#FA8D00]" />
        <span>Loading global branding and theme settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#FA8D00] uppercase tracking-wider block mb-1">
            Global Dynamic Configuration
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Branding, Theme & System Settings
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Every change here dynamically updates the entire website in real-time without recompiling or redeploying.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 border border-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Preview Frontend</span>
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Saved & Applied!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{saving ? 'Applying Changes...' : 'Save Settings'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Global Branding Settings successfully persisted to database and live CSS root variables!</span>
        </div>
      )}

      {/* Settings Navigation Tabs */}
      <div className="flex border-b border-slate-200 space-x-2 overflow-x-auto pb-1 text-xs font-bold">
        <button
          onClick={() => setActiveTab('theme')}
          className={`py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === 'theme' ? 'bg-[#FA8D00] text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Theme & Colors</span>
        </button>

        <button
          onClick={() => setActiveTab('general')}
          className={`py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === 'general' ? 'bg-[#FA8D00] text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Layout className="w-4 h-4" />
          <span>Company & Layout</span>
        </button>

        <button
          onClick={() => setActiveTab('contact')}
          className={`py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === 'contact' ? 'bg-[#FA8D00] text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Phone className="w-4 h-4" />
          <span>Contact & Social</span>
        </button>

        <button
          onClick={() => setActiveTab('commerce')}
          className={`py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === 'commerce' ? 'bg-[#FA8D00] text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Currency & Tax</span>
        </button>

        <button
          onClick={() => setActiveTab('maintenance')}
          className={`py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === 'maintenance' ? 'bg-[#FA8D00] text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Maintenance Mode</span>
        </button>
      </div>

      {/* Main Settings Form Container */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* TAB 1: THEME & COLORS */}
        {activeTab === 'theme' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#FA8D00]" />
                <span>Primary Color Palette (Real-Time CSS Variables)</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                {/* Primary Color */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold block">Primary Brand Color (Buttons, Accents)</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => handleChange('primaryColor', e.target.value)}
                      className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-200"
                    />
                    <input
                      type="text"
                      value={settings.primaryColor}
                      onChange={(e) => handleChange('primaryColor', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Primary Hover */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold block">Primary Hover Shade</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.primaryHover}
                      onChange={(e) => handleChange('primaryHover', e.target.value)}
                      className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-200"
                    />
                    <input
                      type="text"
                      value={settings.primaryHover}
                      onChange={(e) => handleChange('primaryHover', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Secondary Color */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold block">Secondary Color (Navy / Deep Slate)</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.secondaryColor}
                      onChange={(e) => handleChange('secondaryColor', e.target.value)}
                      className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-200"
                    />
                    <input
                      type="text"
                      value={settings.secondaryColor}
                      onChange={(e) => handleChange('secondaryColor', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Accent Color */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold block">Accent Color (High-Voltage Amber)</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.accentColor}
                      onChange={(e) => handleChange('accentColor', e.target.value)}
                      className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-200"
                    />
                    <input
                      type="text"
                      value={settings.accentColor}
                      onChange={(e) => handleChange('accentColor', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Background Color */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold block">Page Background Tone</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.backgroundColor}
                      onChange={(e) => handleChange('backgroundColor', e.target.value)}
                      className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-200"
                    />
                    <input
                      type="text"
                      value={settings.backgroundColor}
                      onChange={(e) => handleChange('backgroundColor', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Text Color */}
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold block">Primary Body Text Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.textPrimary}
                      onChange={(e) => handleChange('textPrimary', e.target.value)}
                      className="w-12 h-10 rounded-lg bg-transparent cursor-pointer border border-slate-200"
                    />
                    <input
                      type="text"
                      value={settings.textPrimary}
                      onChange={(e) => handleChange('textPrimary', e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Typography & Geometry */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Type className="w-4 h-4 text-[#FA8D00]" />
                  <span>Typography & Corner Radii</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Heading Font Family</label>
                    <select
                      value={settings.fontHeading}
                      onChange={(e) => handleChange('fontHeading', e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                    >
                      <option value="Inter, sans-serif">Inter (Modern Clean Industrial)</option>
                      <option value="'Roboto', sans-serif">Roboto</option>
                      <option value="'Montserrat', sans-serif">Montserrat (Geometric Tech)</option>
                      <option value="'Oswald', sans-serif">Oswald (Industrial Bold)</option>
                      <option value="'Open Sans', sans-serif">Open Sans</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-700 font-bold block mb-1">
                      Global Border Radius: {settings.borderRadius}px
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="24"
                      value={settings.borderRadius}
                      onChange={(e) => handleChange('borderRadius', parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-500 mt-2"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Theme Preview Card */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Live Visual Preview</h3>
              <p className="text-xs text-slate-500">See how your theme values render on card and button elements.</p>
              
              <div 
                className="p-5 rounded-2xl border transition-all space-y-3"
                style={{ 
                  backgroundColor: settings.surfaceColor, 
                  borderColor: settings.primaryColor,
                  borderRadius: `${settings.borderRadius}px` 
                }}
              >
                <div 
                  className="px-2.5 py-0.5 rounded text-[11px] font-bold inline-block text-white"
                  style={{ backgroundColor: settings.primaryColor, borderRadius: `${settings.borderRadius / 2}px` }}
                >
                  Best Seller
                </div>
                <h4 
                  className="font-bold text-sm"
                  style={{ color: settings.textPrimary, fontFamily: settings.fontHeading }}
                >
                  Class H 180°C Magnet Wire
                </h4>
                <p 
                  className="text-xs line-clamp-2"
                  style={{ color: settings.textSecondary }}
                >
                  Dual-coat modified polyester base with polyamide-imide top-coat for motor winders.
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <span className="font-extrabold text-sm" style={{ color: settings.textPrimary }}>
                    $245.00 / spool
                  </span>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-xs font-bold text-slate-900 shadow-sm"
                    style={{ 
                      backgroundColor: settings.primaryColor, 
                      borderRadius: `${settings.borderRadius}px` 
                    }}
                  >
                    Add to RFQ
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMPANY & LAYOUT */}
        {activeTab === 'general' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
            <h2 className="text-base font-bold text-slate-900">Company Identity & Header/Footer Layouts</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Company Legal / Brand Name *</label>
                <input
                  type="text"
                  required
                  value={settings.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Company Tagline / Slogan</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => handleChange('tagline', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Header Style Variant</label>
                <select
                  value={settings.headerStyle}
                  onChange={(e) => handleChange('headerStyle', e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                >
                  <option value="sticky">Sticky Navbar (Floats on scroll with blur)</option>
                  <option value="solid">Solid Classic (Stays top)</option>
                  <option value="transparent">Transparent Overlay</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Footer Layout Style</label>
                <select
                  value={settings.footerStyle}
                  onChange={(e) => handleChange('footerStyle', e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                >
                  <option value="mega">Mega 5-Column Industrial Footer</option>
                  <option value="classic">Classic 3-Column Footer</option>
                  <option value="minimal">Minimal Single-Line Footer</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Button Border Style</label>
                <select
                  value={settings.buttonStyle}
                  onChange={(e) => handleChange('buttonStyle', e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                >
                  <option value="filled">Solid Color Fill</option>
                  <option value="outline">High-Contrast Outline</option>
                  <option value="soft">Soft Tint Fill</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Default System Language</label>
                <select
                  value={settings.defaultLanguage}
                  onChange={(e) => handleChange('defaultLanguage', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                >
                  <option value="en">English (US)</option>
                  <option value="de">German (Deutsch)</option>
                  <option value="es">Spanish (Español)</option>
                  <option value="ar">Arabic (العربية)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONTACT & SOCIAL */}
        {activeTab === 'contact' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
            <h2 className="text-base font-bold text-slate-900">Contact Channels & Plant Coordinates</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Telephone Sales Line</label>
                <input
                  type="text"
                  value={settings.contactInfo.phone}
                  onChange={(e) => handleContactChange('phone', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Engineering Inquiries Email</label>
                <input
                  type="email"
                  value={settings.contactInfo.email}
                  onChange={(e) => handleContactChange('email', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">WhatsApp Business Hotline</label>
                <input
                  type="text"
                  value={settings.contactInfo.whatsapp}
                  onChange={(e) => handleContactChange('whatsapp', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Plant Operating Hours</label>
                <input
                  type="text"
                  value={settings.businessHours}
                  onChange={(e) => handleChange('businessHours', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-slate-700 font-bold block">Warehouse & Plant Physical Address</label>
                <input
                  type="text"
                  value={settings.contactInfo.address}
                  onChange={(e) => handleContactChange('address', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-slate-700 font-bold block">Google Maps Embed URL</label>
                <input
                  type="text"
                  value={settings.contactInfo.mapEmbedUrl}
                  onChange={(e) => handleContactChange('mapEmbedUrl', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: COMMERCE & TAX */}
        {activeTab === 'commerce' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
            <h2 className="text-base font-bold text-slate-900">Currency, VAT & Pricing Policies</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Currency Code</label>
                <select
                  value={settings.currency}
                  onChange={(e) => {
                    const c = e.target.value;
                    const symbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', CAD: 'CA$', AED: 'AED ' };
                    setSettings({
                      ...settings,
                      currency: c,
                      currencySymbol: symbols[c] || '$',
                    });
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                >
                  <option value="USD">USD - United States Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="CAD">CAD - Canadian Dollar</option>
                  <option value="AED">AED - UAE Dirham</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Currency Symbol</label>
                <input
                  type="text"
                  value={settings.currencySymbol}
                  onChange={(e) => handleChange('currencySymbol', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Applicable Tax / VAT Rate (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={settings.taxRate}
                  onChange={(e) => handleChange('taxRate', parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>

              <div className="space-y-1 flex items-center pt-5">
                <label className="flex items-center gap-2 cursor-pointer text-slate-800">
                  <input
                    type="checkbox"
                    checked={settings.taxInclusive}
                    onChange={(e) => handleChange('taxInclusive', e.target.checked)}
                    className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 bg-slate-50 border-slate-200"
                  />
                  <span>Product prices displayed are already tax-inclusive</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MAINTENANCE MODE */}
        {activeTab === 'maintenance' && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              <span>Maintenance Mode Switch</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-700">
                When Maintenance Mode is active, a prominent banner is shown to all visitors on the public site advising that database maintenance is in progress.
              </div>

              <label className="flex items-center gap-3 cursor-pointer text-slate-800 text-sm font-bold">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
                  className="w-5 h-5 rounded text-amber-500 focus:ring-amber-400 bg-slate-50 border-slate-200"
                />
                <span>Enable Public Maintenance Banner</span>
              </label>

              <div className="space-y-1">
                <label className="text-slate-700 font-bold block">Maintenance Notification Message</label>
                <textarea
                  rows={3}
                  value={settings.maintenanceMessage}
                  onChange={(e) => handleChange('maintenanceMessage', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-[#FA8D00] focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-[#FA8D00] hover:bg-[#DD6800] text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Saved & Applied!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{saving ? 'Applying Changes...' : 'Save Settings'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
