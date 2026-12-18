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
  const safeActive = products.length ? active % products.length : 0;

  function shift(dir: number) {
    if (!products.length) return;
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
    <section id="menu" className="relative z-30 mx-auto max-w-[1180px] px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      <div className="mx-auto flex max-w-[940px] items-stretch rounded-full bg-sb p-1.5" data-shield>
        {CATEGORIES.map((tab) => {
          const current = tab.id === category;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={current}
              className={`min-w-fit flex-1 whitespace-nowrap rounded-full px-3 font-ui text-[11px] font-extrabold tracking-[0.14em] transition sm:px-5 sm:text-[13px] ${
                current ? "relative z-10 -my-1.5 bg-white py-3.5 text-sb shadow-[0_8px_18px_rgba(0,0,0,0.12)]" : "py-3 text-white"
              }`}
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
        id="menu-stage"
        className="relative mt-16"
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
          className="absolute top-1/2 left-0 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-sb text-white shadow-lg lg:grid xl:-left-3"
          onClick={() => shift(-1)}
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          aria-label="Next"
          className="absolute top-1/2 right-0 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-sb text-white shadow-lg lg:grid xl:-right-3"
          onClick={() => shift(1)}
        >
          <Chevron dir="right" />
        </button>

        <div data-shield className="grid grid-cols-1 items-end gap-5 pt-16 lg:grid-cols-4 lg:px-8">
          {cards.map(({ product, featured: isFeatured, slot }) =>
            product ? (
              <article
                key={`${product.id}-${slot}`}
                className={`relative rounded-[26px] px-4 pb-4 ${
                  isFeatured
                    ? "z-10 flex flex-col bg-sb text-white shadow-[0_22px_40px_rgba(0,0,0,0.28)] lg:min-h-[390px] lg:-translate-y-3"
                    : slot === 2
                      ? "hidden bg-mist text-ink md:flex md:flex-col lg:min-h-[340px]"
                      : "hidden bg-mist text-ink lg:flex lg:flex-col lg:min-h-[340px]"
                }`}
              >
                <div className={`flex justify-center ${isFeatured ? "-mt-[78px]" : "-mt-16"}`}>
                  <ProductVisual visual={product.visual} className={`w-auto object-contain ${isFeatured ? "h-[190px]" : "h-[164px]"}`} />
                </div>
                <h3 className="mt-1 text-center font-ui text-[15px] font-extrabold tracking-[0.08em]">{product.name.toUpperCase()}</h3>
                <p className="text-center font-display text-[26px] font-bold leading-tight">{inr(product.price)}</p>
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
                    className="mt-auto pt-3 text-center font-ui text-[11px] font-extrabold tracking-[0.16em] text-sb"
                    onClick={() => add({ name: product.name, price: product.price, detail: detailFor(product) })}
                  >
                    ADD TO CART
                  </button>
                )}
              </article>
            ) : null,
          )}
        </div>

        {featured && (
          <>
            <div className="relative z-20 mt-5 flex justify-center lg:hidden">
              <button
                type="button"
                className="rounded-full bg-white px-9 py-3 font-ui text-[13px] font-extrabold tracking-[0.16em] text-ink shadow-[0_12px_28px_rgba(0,0,0,0.22)]"
                onClick={() => add({ name: featured.name, price: featured.price, detail: detailFor(featured) })}
              >
                ADD TO CART
              </button>
            </div>
            <div className="relative z-20 -mt-5 hidden grid-cols-4 px-8 lg:grid">
              <span />
              <div className="flex justify-center">
                <button
                  type="button"
                  className="rounded-full bg-white px-8 py-3 font-ui text-[13px] font-extrabold tracking-[0.16em] text-ink shadow-[0_12px_28px_rgba(0,0,0,0.22)]"
                  onClick={() => add({ name: featured.name, price: featured.price, detail: detailFor(featured) })}
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </>
        )}

        <svg className="pointer-events-none absolute -bottom-10 left-[6%] hidden h-16 w-[88%] lg:block" viewBox="0 0 800 70" fill="none" aria-hidden>
          <path d="M24 12 C 140 68, 660 68, 776 14" stroke="white" strokeWidth="1.5" strokeDasharray="1.4 9" strokeLinecap="round" />
          <path d="M766 6c6 4 12 8 16 12-7 1-12 5-16 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
    <div className="relative flex items-center justify-between gap-3 py-2 font-ui text-[10px] font-semibold tracking-[0.14em] sm:text-[11px]">
      <span>{label}</span>
      <button
        type="button"
        className={`inline-flex max-w-[62%] items-center gap-1 ${light ? "text-white" : "text-sb"}`}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span className="truncate">{value ? value.toUpperCase() : "OPTIONS"}</span>
        <Chevron />
      </button>
      {open && (
        <ul className="absolute top-full right-0 z-30 mt-1 w-44 rounded-xl bg-white p-1 text-left text-ink shadow-2xl">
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
