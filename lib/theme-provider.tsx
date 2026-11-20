'use client';

import React, { useEffect } from 'react';
import { BrandingSettings } from '@/lib/types';

export function ThemeStyleInjector({ settings }: { settings: BrandingSettings }) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', settings.primaryColor);
    root.style.setProperty('--color-primary-hover', settings.primaryHover);
    root.style.setProperty('--color-secondary', settings.secondaryColor);
    root.style.setProperty('--color-accent', settings.accentColor);
    root.style.setProperty('--color-background', settings.backgroundColor);
    root.style.setProperty('--color-surface', settings.surfaceColor);
    root.style.setProperty('--color-text-primary', settings.textPrimary);
    root.style.setProperty('--color-text-secondary', settings.textSecondary);
    root.style.setProperty('--border-radius', `${settings.borderRadius}px`);
  }, [settings]);

  return (
    <style dangerouslySetInnerHTML={{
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
      `
    }} />
  );
}
