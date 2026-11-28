'use client';

import React, { createContext, useContext, useMemo, useState, useSyncExternalStore } from 'react';
import { toast } from 'sonner';
import type { CartItem, OrderConfirmation, Product, ProductVariant } from '@vmi/contracts';
import { useI18n } from '@/features/i18n/i18n-context';

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  subtotalThb: number;
  currency: 'THB' | 'USD';
  setCurrency: (c: 'THB' | 'USD') => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  orders: OrderConfirmation[];
  addItem: (product: Product, variant?: ProductVariant, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  recordOrder: (order: OrderConfirmation) => void;
}

const CART_STORAGE_KEY = 'vmi_cart_items';
const ORDERS_STORAGE_KEY = 'vmi_order_history';
const CART_EVENT = 'vmi-cart-change';
const EMPTY_CART: CartItem[] = [];
const EMPTY_ORDERS: OrderConfirmation[] = [];

let cachedCartRaw: string | null = null;
let cachedCartParsed: CartItem[] = EMPTY_CART;
let cachedOrdersRaw: string | null = null;
let cachedOrdersParsed: OrderConfirmation[] = EMPTY_ORDERS;

function subscribeCart(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw !== cachedCartRaw) {
      cachedCartRaw = raw;
      const parsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_CART;
      cachedCartParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    }
    return cachedCartParsed;
  } catch {
    return EMPTY_CART;
  }
}

function getOrdersSnapshot(): OrderConfirmation[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw !== cachedOrdersRaw) {
      cachedOrdersRaw = raw;
      const parsed = raw ? (JSON.parse(raw) as OrderConfirmation[]) : EMPTY_ORDERS;
      cachedOrdersParsed = Array.isArray(parsed) ? parsed : EMPTY_ORDERS;
    }
    return cachedOrdersParsed;
  } catch {
    return EMPTY_ORDERS;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { t, pick } = useI18n();
  const items = useSyncExternalStore(subscribeCart, getCartSnapshot, () => EMPTY_CART);
  const orders = useSyncExternalStore(subscribeCart, getOrdersSnapshot, () => EMPTY_ORDERS);
  const [currency, setCurrency] = useState<'THB' | 'USD'>('THB');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const persistCart = (next: CartItem[]) => {
    try {
      const serialized = JSON.stringify(next);
      cachedCartRaw = serialized;
      cachedCartParsed = next;
      localStorage.setItem(CART_STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(CART_EVENT));
    } catch {
      // ignore
    }
  };

  const addItem = (
    product: Product,
    variant?: ProductVariant,
    quantity = 1,
    openDrawer = true,
  ) => {
    const selected = variant ?? product.variants[0];
    if (!selected) return;

    const existing = items.find(i => i.variantId === selected.id);
    const next = existing
      ? items.map(i =>
          i.variantId === selected.id ? { ...i, quantity: i.quantity + quantity } : i,
        )
      : [
          ...items,
          {
            productId: product.id,
            slug: product.slug,
            variantId: selected.id,
            sku: selected.sku,
            name: product.name,
            volumeLabel: selected.volumeLabel,
            unitPriceThb: selected.priceThb,
            quantity,
            image: product.featuredImage,
          },
        ];

    persistCart(next);
    toast.success(`${t.product.addedToast}: ${pick(product.name)}`);
    if (openDrawer) {
      setCartOpen(true);
    }
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(variantId);
      return;
    }
    persistCart(
      items.map(i => (i.variantId === variantId ? { ...i, quantity } : i)),
    );
  };

  const removeItem = (variantId: string) => {
    persistCart(items.filter(i => i.variantId !== variantId));
  };

  const clearCart = () => {
    persistCart([]);
  };

  const recordOrder = (order: OrderConfirmation) => {
    const next = [order, ...orders];
    try {
      const serialized = JSON.stringify(next);
      cachedOrdersRaw = serialized;
      cachedOrdersParsed = next;
      localStorage.setItem(ORDERS_STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(CART_EVENT));
    } catch {
      // ignore
    }
  };

  const totalQuantity = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const subtotalThb = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPriceThb * i.quantity, 0),
    [items],
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        subtotalThb,
        currency,
        setCurrency,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        orders,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        recordOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
