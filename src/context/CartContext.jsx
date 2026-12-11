import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  calculateCustomizedUnitPrice,
  formatCustomizationSummary,
  getDefaultCustomization,
} from '../utils/customizationUtils';

const STORAGE_KEY_CART = 'lwb_cart_v1';
const STORAGE_KEY_NOTE = 'lwb_gift_note_v1';

const DEFAULT_CART_ITEMS = [
  {
    cartItemId: 'seed-1',
    productId: 'item-1',
    slug: 'gingerbread-cookie-latte',
    name: 'Gingerbread Cookie Latte',
    image: '/images/special_gingerbread_latte.jpg',
    badge: 'Eggless',
    badgeVariant: 'blush',
    basePrice: 320,
    unitPrice: 345,
    quantity: 1,
    customizationProfile: 'espresso-drink',
    customizations: {
      size: 'Hot (Regular)',
      milk: 'Oat Milk',
      sugar: 'Normal Sweet',
      extraShot: 'Standard Espresso',
      toppings: ['Extra Ginger Spice'],
      instructions: '',
    },
    customizationText: 'Oat Milk · Extra Ginger Spice · Hot (Regular)',
  },
  {
    cartItemId: 'seed-2',
    productId: 'item-7',
    slug: 'raspberry-glazed-croissant',
    name: 'Raspberry Glazed Croissant',
    image: '/images/menu_raspberry_croissant.jpg',
    badge: 'Seasonal',
    badgeVariant: 'cranberry',
    basePrice: 265,
    unitPrice: 265,
    quantity: 1,
    customizationProfile: 'pastry',
    customizations: {
      serving: 'Warmed in Oven',
      toppings: [],
      instructions: '',
    },
    customizationText: 'Warmed in Oven',
  },
];

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CART);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CART_ITEMS;
  });

  const [giftNote, setGiftNote] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_NOTE) || '';
    } catch {
      return '';
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [bagPulseKey, setBagPulseKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTE, giftNote);
    } catch {
      // ignore
    }
  }, [giftNote]);

  const addItem = useCallback((product, customSelection = null, qty = 1) => {
    const profileKey = product.customizationProfile || 'pastry';
    const resolvedSelection = customSelection || getDefaultCustomization(profileKey);
    const unitPrice = calculateCustomizedUnitPrice(product.price, profileKey, resolvedSelection);
    const summaryText = formatCustomizationSummary(resolvedSelection);
    const sig = JSON.stringify({ id: product.id, resolvedSelection });

    setItems((prev) => {
      const existingIdx = prev.findIndex((entry) => entry.signature === sig);
      if (existingIdx !== -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + qty,
        };
        return next;
      }
      return [
        ...prev,
        {
          cartItemId: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          signature: sig,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          badge: product.homeDietary || product.badge || 'Veg',
          badgeVariant: product.badgeVariant || 'blush',
          basePrice: product.price,
          unitPrice,
          quantity: qty,
          customizationProfile: profileKey,
          customizations: resolvedSelection,
          customizationText: summaryText || product.dietaryLabel || 'House Classic',
        },
      ];
    });
    setBagPulseKey((k) => k + 1);
  }, []);

  const updateQuantity = useCallback((cartItemId, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity: nextQty } : item))
    );
  }, []);

  const removeItem = useCallback((cartItemId) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const restoreSampleCart = useCallback(() => {
    setItems(DEFAULT_CART_ITEMS);
    setBagPulseKey((k) => k + 1);
  }, []);

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const packaging = itemCount > 0 ? 45 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + packaging + tax;
    return { itemCount, subtotal, packaging, tax, total };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      giftNote,
      setGiftNote,
      isDrawerOpen,
      setIsDrawerOpen,
      bagPulseKey,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      restoreSampleCart,
      ...totals,
    }),
    [
      items,
      giftNote,
      isDrawerOpen,
      bagPulseKey,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      restoreSampleCart,
      totals,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
