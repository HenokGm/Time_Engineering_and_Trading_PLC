'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  FolderTree, 
  FileCheck, 
  Layers, 
  FileText, 
  Menu as MenuIcon, 
  Image as ImageIcon, 
  Users, 
  Sliders, 
  History, 
  ExternalLink, 
  Zap, 
  X, 
  ShieldCheck, 
  Download 
} from 'lucide-react';

const adminNav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products & Wires', href: '/admin/products', icon: Package },
  { label: 'Categories', href: '/admin/categories', icon: FolderTree },
  { label: 'Orders & RFQs', href: '/admin/inquiries', icon: FileCheck },
  { label: 'Homepage Builder', href: '/admin/homepage', icon: Layers },
  { label: 'CMS Pages', href: '/admin/pages', icon: FileText },
  { label: 'Navigation Menus', href: '/admin/menus', icon: MenuIcon },
  { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { label: 'Users & Roles', href: '/admin/users', icon: Users },
  { label: 'Branding & Theme', href: '/admin/settings', icon: Sliders },
  { label: 'Audit Trail / Logs', href: '/admin/activity', icon: History },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileSidebar, setMobileSidebar] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Header Bar */}
      <div className="md:hidden bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-sky-600 rounded-lg text-white">
            <Zap className="w-5 h-5 fill-amber-300 text-amber-300" />
          </div>
          <span className="font-bold text-white text-base">VoltPulse Admin</span>
        </div>
        <button
          onClick={() => setMobileSidebar(!mobileSidebar)}
          className="p-2 rounded-lg bg-slate-800 text-slate-300"
        >
          {mobileSidebar ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 border-r border-slate-800 p-5 flex flex-col justify-between transition-transform duration-300
        md:translate-x-0 md:static md:w-64 flex-shrink-0
        ${mobileSidebar ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="space-y-6">
          {/* Logo & Super Admin Pill */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <Zap className="w-6 h-6 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <div className="font-black text-white text-sm tracking-tight">VoltPulse Control</div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400">
                <ShieldCheck className="w-3 h-3" />
                <span>Super Admin Mode</span>
              </div>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1">
            {adminNav.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebar(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-slate-800/80 space-y-2">
          <a
            href="/api/export/products"
            className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center justify-between transition-colors border border-slate-800"
          >
            <span className="flex items-center gap-2">
              <Download className="w-3.5 h-3.5 text-sky-400" />
              <span>Export CSV</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Catalog</span>
          </a>

          <Link
            href="/"
            target="_blank"
            className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center justify-between transition-colors border border-slate-800"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
              <span>Public Website</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">Live</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin View Container */}
      <main className="flex-1 bg-slate-900 min-h-screen p-4 sm:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

