'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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
  X, 
  ShieldCheck, 
  Download,
  LogOut,
  MapPin,
  Newspaper
} from 'lucide-react';

const adminNav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products & Machinery', href: '/admin/products', icon: Package },
  { label: 'Categories', href: '/admin/categories', icon: FolderTree },
  { label: 'Orders & RFQs', href: '/admin/inquiries', icon: FileCheck },
  { label: 'Homepage Builder', href: '/admin/homepage', icon: Layers },
  { label: 'CMS Pages', href: '/admin/pages', icon: FileText },
  { label: 'News & Announcements', href: '/admin/news', icon: Newspaper },
  { label: 'Branch Locations & Maps', href: '/admin/locations', icon: MapPin },
  { label: 'Navigation Menus', href: '/admin/menus', icon: MenuIcon },
  { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { label: 'Users & RBAC', href: '/admin/users', icon: Users },
  { label: 'Branding & Theme', href: '/admin/settings', icon: Sliders },
  { label: 'Audit Trail / Logs', href: '/admin/activity', icon: History },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const isLoginPage = pathname === '/admin/login' || pathname.startsWith('/admin/login/');

  useEffect(() => {
    if (!isLoginPage) {
      fetch('/api/auth/me')
        .then((res) => res.json())
        .then((data) => {
          if (data.authenticated && data.user) {
            setCurrentUser(data.user);
          }
        })
        .catch(() => {});
    }
  }, [isLoginPage]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col md:flex-row font-sans">
      {/* Mobile Header Bar (Light Mode) */}
      <div className="md:hidden bg-white p-4 border-b border-slate-200 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center p-0.5 border border-slate-200">
            <img src="/images/logo.png" alt="Time Engineering" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-slate-900 text-sm">Time Engineering Admin</span>
        </div>
        <button
          onClick={() => setMobileSidebar(!mobileSidebar)}
          className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
        >
          {mobileSidebar ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation (Pure Light Mode) */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 p-5 flex flex-col justify-between transition-transform duration-300 shadow-sm
        md:translate-x-0 md:static md:w-64 flex-shrink-0
        ${mobileSidebar ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="space-y-6">
          {/* Logo & User Pill */}
          <div className="flex items-center gap-3 px-1">
            <div className="w-11 h-11 rounded-xl bg-orange-50 border border-[#FA8D00]/30 p-1 flex items-center justify-center shadow-xs flex-shrink-0">
              <img src="/images/logo.png" alt="Time Engineering" className="w-full h-full object-contain" />
            </div>
            <div className="overflow-hidden">
              <div className="font-black text-slate-900 text-sm tracking-tight truncate">Time Engineering</div>
              <div className="text-[11px] font-bold text-[#FA8D00] truncate">
                Admin Control Portal
              </div>
            </div>
          </div>

          {/* Current Role Badge */}
          {currentUser && (
            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-slate-700 font-semibold truncate">
                <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                <span className="truncate">{currentUser.name || 'Admin'}</span>
              </div>
              <span className="font-bold text-[#FA8D00] uppercase text-[10px] px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200">
                {currentUser.role?.replace('_', ' ')}
              </span>
            </div>
          )}

          {/* Nav List */}
          <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-280px)] pr-1">
            {adminNav.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebar(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#FA8D00] text-white shadow-md font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-slate-200 space-y-2">
          <a
            href="/api/export/products"
            className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-between transition-colors border border-slate-200"
          >
            <span className="flex items-center gap-2">
              <Download className="w-3.5 h-3.5 text-[#FA8D00]" />
              <span>Export CSV</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Catalog</span>
          </a>

          <Link
            href="/"
            target="_blank"
            className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-between transition-colors border border-slate-200"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-[#FA8D00]" />
              <span>Public Website</span>
            </span>
            <span className="text-[10px] text-emerald-600 font-bold">Live</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center justify-between transition-colors border border-rose-200"
          >
            <span className="flex items-center gap-2">
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </span>
          </button>
        </div>
      </aside>

      {/* Main Admin View Container (Crisp Light Mode) */}
      <main className="flex-1 bg-slate-100/70 min-h-screen p-4 sm:p-8 overflow-y-auto text-slate-900">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
