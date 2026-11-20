'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductVariant } from '@/lib/types';

export interface RFQCartItem {
  id: string; // product id or product-id + variant-id
  productId: string;
  productName: string;
  sku: string;
  image: string;
  variantId?: string;
  variantName?: string;
  quantity: number;
  unitPrice: number;
  pricePerUnit: string;
  notes?: string;
}

interface RFQContextType {
  items: RFQCartItem[];
  addToRFQ: (product: Product, variant?: ProductVariant, quantity?: number, notes?: string) => void;
  removeFromRFQ: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updateNotes: (itemId: string, notes: string) => void;
  clearRFQ: () => void;
  totalItems: number;
  estimatedTotal: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const RFQContext = createContext<RFQContextType | undefined>(undefined);

export function RFQProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RFQCartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('voltpulse_rfq_items');
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load RFQ items', e);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      try {
        localStorage.setItem('voltpulse_rfq_items', JSON.stringify(items));
      } catch (e) {
        console.error('Failed to save RFQ items', e);
      }
    }
  }, [items, mounted]);

  const addToRFQ = (product: Product, variant?: ProductVariant, quantity: number = 1, notes: string = '') => {
    const itemId = variant ? `${product.id}-${variant.id}` : product.id;
    const unitPrice = variant ? variant.price : product.pricing.basePrice;
    const minQty = Math.max(quantity, product.pricing.moq || 1);

    setItems(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => 
          item.id === itemId 
            ? { ...item, quantity: item.quantity + minQty, notes: notes || item.notes }
            : item
        );
      } else {
        return [...prev, {
          id: itemId,
          productId: product.id,
          productName: product.name,
          sku: variant ? variant.sku : product.sku,
          image: product.images[0] || '/images/placeholder.jpg',
          variantId: variant?.id,
          variantName: variant?.name,
          quantity: minQty,
          unitPrice,
          pricePerUnit: product.pricing.pricePerUnit || 'per unit',
          notes,
        }];
      }
    });

    setIsOpen(true);
  };

  const removeFromRFQ = (itemId: string) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromRFQ(itemId);
      return;
    }
    setItems(prev => prev.map(item => item.id === itemId ? { ...item, quantity } : item));
  };

  const updateNotes = (itemId: string, notes: string) => {
    setItems(prev => prev.map(item => item.id === itemId ? { ...item, notes } : item));
  };

  const clearRFQ = () => {
    setItems([]);
  };

  const totalItems = mounted ? items.reduce((acc, curr) => acc + curr.quantity, 0) : 0;
  const estimatedTotal = mounted ? items.reduce((acc, curr) => acc + (curr.unitPrice * curr.quantity), 0) : 0;

  return (
    <RFQContext.Provider value={{
      items,
      addToRFQ,
      removeFromRFQ,
      updateQuantity,
      updateNotes,
      clearRFQ,
      totalItems,
      estimatedTotal,
      isOpen,
      setIsOpen,
    }}>
      {children}
    </RFQContext.Provider>
  );
}

export function useRFQ() {
  const context = useContext(RFQContext);
  if (!context) {
    throw new Error('useRFQ must be used within an RFQProvider');
  }
  return context;
}

