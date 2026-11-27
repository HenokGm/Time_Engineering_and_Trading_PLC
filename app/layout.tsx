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
  const siteUrl = "https://timeengineeringandtradingplc.vercel.app";
  const desc = "Ethiopia's premier industrial electrical supplier. High-temperature Class H/200 magnet wire, 0.6/1kV & 33kV XLPE power cables, cast resin & oil transformers, IE3/IE4 electric motors, and switchgear. IEC & NEMA certified with rapid 2-hour RFQ turnaround.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: `%s | ${settings.companyName}`,
      default: `${settings.companyName} | Industrial Electrical Systems & Machinery Trading Ethiopia`,
    },
    description: desc,
    keywords: [
      "Time Engineering PLC",
      "Time Engineering and Trading PLC",
      "magnet wire Ethiopia",
      "enameled copper wire Addis Ababa",
      "submersible pump wire",
      "XLPE armored cable",
      "cast resin transformer",
      "electric motors Ethiopia",
      "switchgear Addis Ababa",
      "copper busbar Ethiopia",
      "VoltPulse"
    ],
    authors: [{ name: "Time Engineering PLC", url: siteUrl }],
    creator: "Time Engineering PLC",
    publisher: "Time Engineering PLC",
    icons: {
      icon: settings.favicon || "/images/logo.png",
      apple: "/images/logo.png",
    },
    openGraph: {
      title: `${settings.companyName} | Industrial Electrical Systems & Machinery Trading`,
      description: desc,
      url: siteUrl,
      siteName: settings.companyName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/images/logo.png",
          width: 512,
          height: 512,
          alt: settings.companyName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.companyName} | Industrial Electrical Solutions Ethiopia`,
      description: desc,
      images: ["/images/logo.png"],
    },
    robots: {
      index: true,
      follow: true,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Time Engineering PLC",
              "alternateName": "Time Engineering and Trading PLC",
              "url": "https://timeengineeringandtradingplc.vercel.app",
              "logo": "https://timeengineeringandtradingplc.vercel.app/images/logo.png",
              "description": "Premier Ethiopian supplier of industrial magnet wire, power cables, transformers, electric motors, and switchgear under the VoltPulse series.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Ethio-China Friendship Road, Meskel Flower Area, Commercial Center 3rd Floor",
                "addressLocality": "Addis Ababa",
                "addressCountry": "ET"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+251-114-424570",
                "contactType": "sales",
                "areaServed": "ET",
                "availableLanguage": ["English", "Amharic"]
              },
              "sameAs": [
                "https://linkedin.com/company/time-engineering-trading",
                "https://facebook.com/timeengineeringtrading"
              ]
            })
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
