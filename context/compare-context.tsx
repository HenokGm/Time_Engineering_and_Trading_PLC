'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/lib/types';

interface CompareContextType {
  compareList: Product[];
  addToCompare: (product: Product) => boolean;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('voltpulse_compare_items');
      if (saved) {
        setCompareList(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      try {
        localStorage.setItem('voltpulse_compare_items', JSON.stringify(compareList));
      } catch (e) {
        console.error(e);
      }
    }
  }, [compareList, mounted]);

  const addToCompare = (product: Product): boolean => {
    if (compareList.length >= 4) {
      alert("You can compare up to 4 electrical products at a time.");
      return false;
    }
    if (compareList.some(p => p.id === product.id)) {
      return false;
    }
    setCompareList(prev => [...prev, product]);
    return true;
  };

  const removeFromCompare = (productId: string) => {
    setCompareList(prev => prev.filter(p => p.id !== productId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isInCompare = (productId: string) => {
    if (!mounted) return false;
    return compareList.some(p => p.id === productId);
  };

  return (
    <CompareContext.Provider value={{
      compareList: mounted ? compareList : [],
      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
    }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}

