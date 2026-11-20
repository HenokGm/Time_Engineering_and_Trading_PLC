import type { Metadata } from "next";
import "./globals.css";
import { getSettings, getMenuItems } from "@/lib/db";
import { ThemeRealtimeSync } from "@/lib/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { RFQProvider } from "@/context/rfq-context";
import { CompareProvider } from "@/context/compare-context";
import { AppShell } from "@/components/app-shell";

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
    <html lang={settings.defaultLanguage || "en"} suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --color-primary: ${settings.primaryColor};
                --color-primary-hover: ${settings.primaryHover};
                --color-secondary: ${settings.secondaryColor};
                --color-accent: ${settings.accentColor};
                --color-background: ${settings.backgroundColor};
                --color-surface: ${settings.surfaceColor};
                --color-text-primary: ${settings.textPrimary};
                --color-text-secondary: ${settings.textSecondary};
                --border-radius: ${settings.borderRadius}px;
                --font-heading: ${settings.fontHeading};
                --font-body: ${settings.fontBody};
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-text-primary antialiased font-sans" suppressHydrationWarning>
        <ThemeRealtimeSync settings={settings} />
        <LanguageProvider>
          <CompareProvider>
            <RFQProvider>
              <AppShell settings={settings} headerMenu={headerMenu}>
                {children}
              </AppShell>
            </RFQProvider>
          </CompareProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
