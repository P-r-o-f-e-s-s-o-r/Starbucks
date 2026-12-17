"use client";

import { useMemo, useRef, useState } from "react";
import { Chevron } from "@/components/icons";
import { ProductVisual } from "@/components/visuals";
import { CATEGORIES, OPTION_SETS, PRODUCTS, inr, type CategoryId, type Product } from "@/lib/data";
import { useCart } from "@/lib/state";

export function MenuSection() {
  const [category, setCategory] = useState<CategoryId>("drinks");
  const [active, setActive] = useState(1);
  const [picked, setPicked] = useState<Record<string, Record<string, string>>>({});
  const startX = useRef(0);
  const { add } = useCart();
  const products = useMemo(() => PRODUCTS.filter((item) => item.category === category), [category]);
  const safeActive = active % Math.max(products.length, 1);

  function shift(dir: number) {
    setActive((value) => (value + dir + products.length) % products.length);
  }

  function detailFor(product: Product) {
    const groups = OPTION_SETS[product.category];
    const chosen = picked[product.id] ?? {};
    return groups.map((group) => chosen[group.key] ?? group.choices[0]).join(" · ");
  }

  const cards = [0, 1, 2, 3].map((slot) => {
    const index = (safeActive + slot - 1 + products.length) % products.length;
    return { product: products[index], featured: slot === 1, slot };
  });
  const featured = cards[1]?.product;

  return (
    <section id="menu" className="relative mx-auto max-w-[1240px] px-4 pb-24 pt-6 md:px-6">
      <div className="mx-auto flex max-w-[980px] items-stretch overflow-x-auto rounded-full bg-sb p-1">
        {CATEGORIES.map((tab) => {
          const current = tab.id === category;
          return (
            <button
              key={tab.id}
              type="button"
              className={`min-w-fit flex-1 whitespace-nowrap rounded-full px-4 py-3 font-ui text-[11px] font-extrabold tracking-[0.16em] transition md:px-6 md:text-sm ${
                current ? "-my-2 bg-white text-sb shadow-[0_10px_24px_rgba(0,0,0,0.16)]" : "text-white"
              }`}
              aria-pressed={current}
              onClick={() => {
                setCategory(tab.id);
                setActive(1);
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className="relative mt-12"
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const delta = event.clientX - startX.current;
          if (delta > 48) shift(-1);
          if (delta < -48) shift(1);
        }}
      >
        <button
          type="button"
          aria-label="Previous"
          className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-sb text-white shadow-lg md:grid lg:-left-2"
          onClick={() => shift(-1)}
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          aria-label="Next"
          className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-sb text-white shadow-lg md:grid lg:-right-2"
          onClick={() => shift(1)}
        >
          <Chevron dir="right" />
        </button>

        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {cards.map(({ product, featured: isFeatured, slot }) => (
            <article
              key={`${product.id}-${slot}`}
              className={`relative flex-col rounded-[28px] px-4 pb-5 pt-3 ${
                isFeatured
                  ? "z-10 flex bg-sb text-white shadow-[0_24px_50px_rgba(0,0,0,0.28)] lg:-translate-y-8"
                  : slot === 2
                    ? "hidden bg-mist text-ink md:flex"
                    : "hidden bg-mist text-ink lg:flex"
              }`}
            >
              <div className={`pointer-events-none absolute inset-0 rounded-[28px] ${isFeatured ? "bg-dots-light" : "bg-dots"}`} />
              <div className="mx-auto h-52 w-full max-w-[210px]">
                <ProductVisual visual={product.visual} flavor={product.flavor} className="h-full w-full object-contain" />
              </div>
              <h3 className="mt-1 text-center font-ui text-lg font-extrabold tracking-wide">{product.name.toUpperCase()}</h3>
              <p className="text-center font-display text-2xl font-bold">{inr(product.price)}</p>
              <div className={`mt-2 divide-y ${isFeatured ? "divide-white/25" : "divide-ink/10"}`}>
                {OPTION_SETS[product.category].map((group) => (
                  <OptionRow
                    key={group.key}
                    label={group.label}
                    value={picked[product.id]?.[group.key]}
                    choices={group.choices}
                    light={isFeatured}
                    onChange={(value) =>
                      setPicked((current) => ({
                        ...current,
                        [product.id]: { ...current[product.id], [group.key]: value },
                      }))
                    }
                  />
                ))}
              </div>
              {!isFeatured && (
                <button
                  type="button"
                  className="mt-3 font-ui text-xs font-extrabold tracking-[0.16em] text-sb"
                  onClick={() => add({ name: product.name, price: product.price, detail: detailFor(product) })}
                >
                  ADD TO CART
                </button>
              )}
            </article>
          ))}
        </div>

        {featured && (
          <>
            <div className="mt-5 flex justify-center lg:hidden">
              <button
                type="button"
                className="rounded-full bg-white px-10 py-3 font-ui text-sm font-extrabold tracking-[0.16em] text-ink shadow-[0_12px_30px_rgba(0,0,0,0.2)]"
                onClick={() => add({ name: featured.name, price: featured.price, detail: detailFor(featured) })}
              >
                ADD TO CART
              </button>
            </div>
            <div className="relative z-20 -mt-4 hidden grid-cols-4 px-10 lg:grid">
              <span />
              <button
                type="button"
                className="justify-self-center rounded-full bg-white px-10 py-3 font-ui text-sm font-extrabold tracking-[0.16em] text-ink shadow-[0_12px_30px_rgba(0,0,0,0.2)]"
                onClick={() => add({ name: featured.name, price: featured.price, detail: detailFor(featured) })}
              >
                ADD TO CART
              </button>
            </div>
          </>
        )}

        <svg className="pointer-events-none absolute -bottom-16 left-[6%] hidden h-16 w-[88%] lg:block" viewBox="0 0 800 70" fill="none" aria-hidden>
          <path d="M30 8 C 90 66, 710 66, 770 8" stroke="white" strokeWidth="1.6" strokeDasharray="2 11" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}

function OptionRow({
  label,
  value,
  choices,
  light,
  onChange,
}: {
  label: string;
  value?: string;
  choices: string[];
  light: boolean;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex items-center justify-between gap-3 py-2 font-ui text-[10px] font-semibold tracking-[0.14em] md:text-[11px]">
      <span>{label}</span>
      <button type="button" className="inline-flex max-w-[58%] items-center gap-1 truncate" onClick={() => setOpen((current) => !current)} aria-expanded={open}>
        <span className="truncate">{value ? value.toUpperCase() : "OPTIONS"}</span>
        <Chevron />
      </button>
      {open && (
        <ul className={`absolute right-0 top-full z-30 mt-1 w-44 rounded-xl p-1 text-left shadow-2xl ${light ? "bg-white text-ink" : "bg-white text-ink"}`}>
          {choices.map((choice) => (
            <li key={choice}>
              <button
                type="button"
                className="w-full rounded-lg px-3 py-2 text-left font-ui text-[11px] font-semibold tracking-wide hover:bg-mist"
                onClick={() => {
                  onChange(choice);
                  setOpen(false);
                }}
              >
                {choice}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
