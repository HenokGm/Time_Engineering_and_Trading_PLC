'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'de' | 'es' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.products": "Products",
    "nav.categories": "Categories",
    "nav.rfq": "Request Quote",
    "nav.compare": "Compare",
    "nav.services": "Services",
    "nav.about": "About Us",
    "nav.contact": "Contact",
    "nav.admin": "Admin Panel",
    "btn.request_quote": "Request a Quote",
    "btn.add_to_rfq": "Add to Inquiry",
    "btn.view_details": "View Specs",
    "btn.download_datasheet": "Download Datasheet",
    "btn.ask_engineer": "Ask an Engineer",
    "badge.in_stock": "In Stock",
    "badge.rfq_only": "RFQ / Custom Spec",
    "filter.all": "All Categories",
    "filter.sort_by": "Sort By",
    "filter.price_asc": "Price: Low to High",
    "filter.price_desc": "Price: High to Low",
    "filter.newest": "Newest Arrivals",
  },
  de: {
    "nav.products": "Produkte",
    "nav.categories": "Kategorien",
    "nav.rfq": "Angebot anfordern",
    "nav.compare": "Vergleichen",
    "nav.services": "Dienstleistungen",
    "nav.about": "Über uns",
    "nav.contact": "Kontakt",
    "nav.admin": "Admin-Bereich",
    "btn.request_quote": "Angebot anfordern",
    "btn.add_to_rfq": "Zur Anfrage hinzufügen",
    "btn.view_details": "Details anzeigen",
    "btn.download_datasheet": "Datenblatt herunterladen",
    "btn.ask_engineer": "Ingenieur fragen",
    "badge.in_stock": "Auf Lager",
    "badge.rfq_only": "Auf Anfrage",
    "filter.all": "Alle Kategorien",
    "filter.sort_by": "Sortieren nach",
    "filter.price_asc": "Preis: aufsteigend",
    "filter.price_desc": "Preis: absteigend",
    "filter.newest": "Neueste zuerst",
  },
  es: {
    "nav.products": "Productos",
    "nav.categories": "Categorías",
    "nav.rfq": "Solicitar Cotización",
    "nav.compare": "Comparar",
    "nav.services": "Servicios",
    "nav.about": "Nosotros",
    "nav.contact": "Contacto",
    "nav.admin": "Panel Admin",
    "btn.request_quote": "Pedir Cotización",
    "btn.add_to_rfq": "Añadir a Consulta",
    "btn.view_details": "Ver Detalles",
    "btn.download_datasheet": "Descargar Ficha",
    "btn.ask_engineer": "Consultar a Ingeniero",
    "badge.in_stock": "En Stock",
    "badge.rfq_only": "Bajo Pedido",
    "filter.all": "Todas las Categorías",
    "filter.sort_by": "Ordenar por",
    "filter.price_asc": "Precio: Menor a Mayor",
    "filter.price_desc": "Precio: Mayor a Menor",
    "filter.newest": "Más Recientes",
  },
  ar: {
    "nav.products": "المنتجات",
    "nav.categories": "الفئات",
    "nav.rfq": "طلب عرض أسعار",
    "nav.compare": "مقارنة",
    "nav.services": "الخدمات",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",
    "nav.admin": "لوحة الإدارة",
    "btn.request_quote": "طلب عرض أسعار",
    "btn.add_to_rfq": "إضافة للاستفسار",
    "btn.view_details": "عرض المواصفات",
    "btn.download_datasheet": "تحميل كشف المواصفات",
    "btn.ask_engineer": "استشر مهندساً",
    "badge.in_stock": "متوفر في المخزن",
    "badge.rfq_only": "حسب الطلب",
    "filter.all": "جميع الفئات",
    "filter.sort_by": "ترتيب حسب",
    "filter.price_asc": "السعر: من الأقل للأعلى",
    "filter.price_desc": "السعر: من الأعلى للأقل",
    "filter.newest": "الأحدث",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en'][key] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} className="flex flex-col min-h-screen flex-1">
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

