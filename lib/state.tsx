"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { FlavorId } from "@/lib/data";

type CartItem = {
  key: string;
  name: string;
  price: number;
  qty: number;
  detail: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  toast: string | null;
  add: (item: { name: string; price: number; detail?: string }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const FlavorContext = createContext<{ flavor: FlavorId; setFlavor: (flavor: FlavorId) => void } | null>(null);
const ShotContext = createContext<Record<string, string>>({});

const STORAGE_KEY = "sb-cart";

export function Providers({ children }: { children: ReactNode }) {
  const [flavor, setFlavor] = useState<FlavorId>("mocha");
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [shots, setShots] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      /* ignore broken session data */
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let cancel = false;
    import("@/lib/bakeCups")
      .then((mod) => mod.bakeAll())
      .then((next) => {
        if (!cancel) setShots(next);
      })
      .catch(() => {
        /* cards fall back to illustrated cups */
      });
    return () => {
      cancel = true;
    };
  }, []);

  const persist = useCallback((next: CartItem[]) => {
    setItems(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* private mode */
    }
  }, []);

  const add = useCallback(
    (item: { name: string; price: number; detail?: string }) => {
      const detail = item.detail ?? "";
      const key = `${item.name}|${detail}`;
      const existing = items.find((entry) => entry.key === key);
      const next = existing
        ? items.map((entry) => (entry.key === key ? { ...entry, qty: entry.qty + 1 } : entry))
        : [...items, { key, name: item.name, price: item.price, qty: 1, detail }];
      persist(next);
      setToast(`Added ${item.name}`);
      setOpen(true);
    },
    [items, persist],
  );

  const setQty = useCallback(
    (key: string, qty: number) => {
      const next = qty <= 0 ? items.filter((entry) => entry.key !== key) : items.map((entry) => (entry.key === key ? { ...entry, qty } : entry));
      persist(next);
    },
    [items, persist],
  );

  const remove = useCallback(
    (key: string) => persist(items.filter((entry) => entry.key !== key)),
    [items, persist],
  );

  const clear = useCallback(() => persist([]), [persist]);

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  const cartValue = useMemo(
    () => ({ items, count, total, open, setOpen, toast, add, setQty, remove, clear }),
    [items, count, total, open, toast, add, setQty, remove, clear],
  );

  return (
    <FlavorContext.Provider value={{ flavor, setFlavor }}>
      <CartContext.Provider value={cartValue}>
        <ShotContext.Provider value={shots}>{children}</ShotContext.Provider>
      </CartContext.Provider>
    </FlavorContext.Provider>
  );
}

export function useFlavor() {
  const value = useContext(FlavorContext);
  if (!value) throw new Error("Flavor context missing");
  return value;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("Cart context missing");
  return value;
}

export function useShots() {
  return useContext(ShotContext);
}
