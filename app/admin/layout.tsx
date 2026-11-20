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
  { label: 'Products & Catalog', href: '/admin/products', icon: Package },
  { label: 'Categories', href: '/admin/categories', icon: FolderTree },
  { label: 'RFQs & Quotes', href: '/admin/inquiries', icon: FileCheck },
  { label: 'Homepage Builder', href: '/admin/homepage', icon: Layers },
  { label: 'CMS Pages', href: '/admin/pages', icon: FileText },
  { label: 'News & Announcements', href: '/admin/news', icon: Newspaper },
  { label: 'Branch Locations', href: '/admin/locations', icon: MapPin },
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
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Header Bar */}
      <div className="md:hidden bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#001F58] rounded-lg text-[#ECAA32] border border-[#ECAA32]/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-bold text-white text-base">Fana Sacco Control</span>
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
          {/* Logo & User Pill */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl bg-[#001F58] border border-[#ECAA32]/40 flex items-center justify-center text-[#ECAA32] shadow-md flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="overflow-hidden">
              <div className="font-black text-white text-sm tracking-tight truncate">Fana Sacco Control</div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-400 capitalize truncate">
                <span>{currentUser?.name || 'Authorized Admin'}</span>
              </div>
            </div>
          </div>

          {/* Current Role Badge */}
          {currentUser && (
            <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-medium">Role:</span>
              <span className="font-bold text-emerald-400 uppercase text-[10px]">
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
                      ? 'bg-[#001F58] text-[#ECAA32] border border-[#ECAA32]/40 shadow-md'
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
        <div className="pt-4 border-t border-slate-800/80 space-y-2">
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
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Public Website</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">Live</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center justify-between transition-colors border border-rose-500/20"
          >
            <span className="flex items-center gap-2">
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </span>
          </button>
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
