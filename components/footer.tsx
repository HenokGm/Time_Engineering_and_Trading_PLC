'use client';

import React from 'react';
import Link from 'next/link';
import { BrandingSettings } from '@/lib/types';
import { 
  Zap, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  FileText, 
  MessageSquare, 
  ArrowRight, 
  Linkedin, 
  Youtube, 
  Twitter, 
  Facebook 
} from 'lucide-react';

interface FooterProps {
  settings: BrandingSettings;
}

export function Footer({ settings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Highlights Strip */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">IEC & NEMA Certified</div>
              <div className="text-slate-400">100% dielectric & spark tested</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">99.99% ETP Copper</div>
              <div className="text-slate-400">Guaranteed 100%+ IACS conductivity</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">2-Hour RFQ Response</div>
              <div className="text-slate-400">Engineering quotation team on duty</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Complete Mill Certificates</div>
              <div className="text-slate-400">MTC, RoHS, and REACH documentation</div>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12 border-b border-slate-800">
          {/* Company Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-1 flex items-center justify-center shadow-md">
                <img src="/images/logo.png" alt={settings.companyName} className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-black text-white tracking-tight">
                {settings.companyName}
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {settings.tagline}
            </p>
            <div className="pt-2 text-xs space-y-2 text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <span>{settings.contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href={`tel:${settings.contactInfo.phone}`} className="hover:text-white transition-colors">{settings.contactInfo.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href={`mailto:${settings.contactInfo.email}`} className="hover:text-white transition-colors">{settings.contactInfo.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>{settings.businessHours}</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              {settings.socialLinks.map((s, idx) => (
                <a 
                  key={idx}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-sky-600 hover:border-sky-600 transition-colors"
                  title={s.platform}
                >
                  {s.platform === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                  {s.platform === 'YouTube' && <Youtube className="w-4 h-4" />}
                  {s.platform === 'Twitter' && <Twitter className="w-4 h-4" />}
                  {s.platform === 'Facebook' && <Facebook className="w-4 h-4" />}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Products & Categories */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Electrical Equipment</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/products?category=cat-magnet-wire" className="hover:text-white transition-colors">Class H Magnet Wire</Link></li>
              <li><Link href="/products?category=cat-submersible-wire" className="hover:text-white transition-colors">Submersible Pump Wire</Link></li>
              <li><Link href="/products?category=cat-power-cables" className="hover:text-white transition-colors">XLPE Armored Cables</Link></li>
              <li><Link href="/products?category=cat-transformers" className="hover:text-white transition-colors">Cast Resin Transformers</Link></li>
              <li><Link href="/products?category=cat-electric-motors" className="hover:text-white transition-colors">IE4 Induction Motors</Link></li>
              <li><Link href="/products?category=cat-switchgear" className="hover:text-white transition-colors">3200A Air Breakers (ACB)</Link></li>
              <li><Link href="/products" className="text-sky-400 font-semibold hover:underline flex items-center gap-1">All Products <ArrowRight className="w-3 h-3" /></Link></li>
            </ul>
          </div>

          {/* Column 3: Engineering Resources */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Technical Resources</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/blog/comprehensive-awg-vs-metric-wire-gauge-guide-motor-rewinding" className="hover:text-white transition-colors">AWG to Metric Wire Charts</Link></li>
              <li><Link href="/blog/understanding-iec-60317-13-class-h-vs-class-200-dual-coated-enamels" className="hover:text-white transition-colors">Class H vs Class 200 Enamel</Link></li>
              <li><Link href="/blog/cast-resin-dry-type-vs-oil-immersed-transformers-cost-comparison" className="hover:text-white transition-colors">Dry-Type vs Oil Transformers</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Custom Winding & Testing</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Case Studies & Gallery</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">Engineering FAQ</Link></li>
            </ul>
          </div>

          {/* Column 4: Quick RFQ & Newsletter */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Fast RFQ & Orders</h4>
            <p className="text-xs text-slate-400">
              Need immediate pricing for tender documents or plant shutdown?
            </p>
            <Link
              href="/rfq"
              className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Submit RFQ Schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href={`https://wa.me/${settings.contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Emergency Desk</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal & Tax Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span suppressHydrationWarning>© {currentYear}</span> {settings.companyName}. All rights reserved. 
            {settings.taxInclusive 
              ? ` Prices include applicable VAT/sales taxes (${settings.taxRate}%).` 
              : ` Applicable industrial taxes (${settings.taxRate}%) calculated at quote invoice.`}
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/pages/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/pages/terms" className="hover:text-white transition-colors">Terms of Sale</Link>
            <span>•</span>
            <Link href="/admin" className="hover:text-sky-400 transition-colors font-medium">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

