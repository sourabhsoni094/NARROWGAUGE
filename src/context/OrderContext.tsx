import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_MENU_ITEMS, CAFE_BITES } from '../data/brandData';
import { MenuItem } from '../types';

const STORAGE_KEY = 'ng_order';
const ITEMS = new Map([...ALL_MENU_ITEMS, ...CAFE_BITES].map((item) => [item.id, item]));

export interface OrderLine {
  item: MenuItem;
  quantity: number;
}

interface OrderContextType {
  lines: OrderLine[];
  count: number;
  /** Rupees, leaving out items sold at MRP. */
  total: number;
  hasMrpItems: boolean;
  quantityOf: (id: string) => number;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

/** "₹220" -> 220; "MRP" -> 0. */
export const priceOf = (item: MenuItem): number => Number((item.price ?? '').replace(/\D/g, ''));

const loadSaved = (): Record<string, number> => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    // Drop anything no longer on the menu
    return Object.fromEntries(
      Object.entries(saved as Record<string, number>).filter(([id, n]) => ITEMS.has(id) && Number.isInteger(n) && n > 0)
    );
  } catch {
    return {};
  }
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quantities, setQuantities] = useState(loadSaved);

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities)), [quantities]);

  const value = useMemo<OrderContextType>(() => {
    const lines = Object.entries(quantities).map(([id, quantity]) => ({ item: ITEMS.get(id)!, quantity }));
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * priceOf(line.item), 0),
      hasMrpItems: lines.some((line) => priceOf(line.item) === 0),
      quantityOf: (id) => quantities[id] ?? 0,
      setQuantity: (id, quantity) => {
        navigator.vibrate?.(12);
        setQuantities((previous) => {
          const next = { ...previous, [id]: Math.min(quantity, 50) };
          if (quantity <= 0) delete next[id];
          return next;
        });
      },
      clear: () => setQuantities({}),
    };
  }, [quantities]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};

export const useOrder = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within an OrderProvider');
  return context;
};
