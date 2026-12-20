"use client";

import { useEffect, useState } from "react";
import { inr } from "@/lib/data";
import { useCart } from "@/lib/state";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, clear, total, count } = useCart();
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (items.length > 0) setPlaced(false);
  }, [items.length]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <button type="button" aria-label="Close cart" className={`absolute inset-0 bg-black/55 backdrop-blur-[2px] transition duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-ui text-lg font-extrabold tracking-[0.14em]">YOUR CART</h2>
          <button type="button" className="rounded-full px-3 py-1 font-ui text-sm font-bold transition hover:bg-mist active:scale-95" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {placed && <p className="rise rounded-2xl bg-white p-4 text-sm leading-relaxed shadow-sm">Order placed. We’ll have it ready at the bar.</p>}
          {!placed && items.length === 0 && <p className="text-sm text-ink/70">Your cart is empty. The bar is waiting.</p>}
          {items.map((item, idx) => (
            <div key={item.key} className="item-enter rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md" style={{ animationDelay: `${idx * 45}ms` }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-ui font-extrabold">{item.name}</p>
                  {item.detail && <p className="mt-1 text-xs text-ink/60">{item.detail}</p>}
                </div>
                <p className="font-display font-bold">{inr(item.price * item.qty)}</p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button type="button" className="grid h-8 w-8 place-items-center rounded-full bg-mist font-bold transition hover:bg-sb hover:text-white active:scale-90" aria-label={`Decrease ${item.name}`} onClick={() => setQty(item.key, item.qty - 1)}>
                    −
                  </button>
                  <span key={item.qty} className="rise w-6 text-center font-ui text-sm font-bold">{item.qty}</span>
                  <button type="button" className="grid h-8 w-8 place-items-center rounded-full bg-mist font-bold transition hover:bg-sb hover:text-white active:scale-90" aria-label={`Increase ${item.name}`} onClick={() => setQty(item.key, item.qty + 1)}>
                    +
                  </button>
                </div>
                <button type="button" className="text-xs font-semibold tracking-wide text-sb-deep transition hover:text-red-600" onClick={() => remove(item.key)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-ink/10 px-5 py-5">
          <div className="flex items-center justify-between font-ui">
            <span className="font-semibold tracking-wide">{count} items</span>
            <span key={total} className="rise font-display text-2xl font-extrabold">{inr(total)}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            className="btn-sheen mt-4 w-full rounded-full bg-sb py-3 font-ui text-sm font-extrabold tracking-[0.16em] text-white shadow-[0_10px_22px_rgba(0,122,77,0.3)] transition duration-200 hover:bg-sb-deep active:scale-[0.98] disabled:opacity-40"
            onClick={() => {
              if (items.length === 0) return;
              clear();
              setPlaced(true);
            }}
          >
            PLACE ORDER
          </button>
        </div>
      </aside>
    </div>
  );
}
