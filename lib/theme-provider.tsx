'use client';

import React, { useEffect } from 'react';
import { BrandingSettings } from '@/lib/types';

export function ThemeRealtimeSync({ settings }: { settings: BrandingSettings }) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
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
    root.style.setProperty('--font-heading', settings.fontHeading);
    root.style.setProperty('--font-body', settings.fontBody);
  }, [settings]);

  return null;
}
