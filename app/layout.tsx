import type { Metadata } from "next";
import "./globals.css";
import { getSettings, getMenuItems } from "@/lib/db";
import { ThemeStyleInjector } from "@/lib/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { RFQProvider } from "@/context/rfq-context";
import { CompareProvider } from "@/context/compare-context";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RFQDrawer } from "@/components/rfq-drawer";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSettings();
  return {
    title: {
      template: `%s | ${settings.companyName}`,
      default: `${settings.companyName} | ${settings.tagline}`,
    },
    description: settings.tagline,
    icons: {
      icon: settings.favicon || "/favicon.ico",
    },
    openGraph: {
      title: settings.companyName,
      description: settings.tagline,
      siteName: settings.companyName,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSettings();
  const headerMenu = getMenuItems("header");

  return (
    <html lang={settings.defaultLanguage || "en"}>
      <head>
        <ThemeStyleInjector settings={settings} />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-text-primary antialiased font-sans">
        <LanguageProvider>
          <CompareProvider>
            <RFQProvider>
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
            </RFQProvider>
          </CompareProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
