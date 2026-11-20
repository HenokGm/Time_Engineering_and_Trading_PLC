'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { BrandingSettings, MenuItem } from '@/lib/types';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RFQDrawer } from '@/components/rfq-drawer';

interface AppShellProps {
  children: React.ReactNode;
  settings: BrandingSettings;
  headerMenu: MenuItem[];
}

export function AppShell({ children, settings, headerMenu }: AppShellProps) {
  const pathname = usePathname();
  const isAuthOrAdmin = pathname?.startsWith('/admin') || pathname === '/login';

  if (isAuthOrAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      {settings.maintenanceMode && (
        <div className="bg-amber-500 text-slate-950 font-bold py-2.5 px-4 text-center text-xs shadow-sm">
          ⚠️ <strong>Notice:</strong> {settings.maintenanceMessage}
        </div>
      )}
      <Header settings={settings} menuItems={headerMenu} />
      <main className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
      <RFQDrawer currencySymbol={settings.currencySymbol} />
    </>
  );
}

