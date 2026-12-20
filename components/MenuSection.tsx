"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState } from "react";
import { Chevron } from "@/components/icons";
import { Tilt3D } from "@/components/MotionPrimitives";
import { ProductVisual } from "@/components/visuals";
import { CATEGORIES, OPTION_SETS, PRODUCTS, inr, type CategoryId, type Product } from "@/lib/data";
import { useCart } from "@/lib/state";

export function MenuSection() {
  const [category, setCategory] = useState<CategoryId>("drinks");
  const [active, setActive] = useState(1);
  const [picked, setPicked] = useState<Record<string, Record<string, string>>>({});
  const startX = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const products = useMemo(() => PRODUCTS.filter((item) => item.category === category), [category]);
  const safeActive = products.length ? active % products.length : 0;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-menu-tabs]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      });
      gsap.from("[data-menu-card]", {
        y: 42,
        opacity: 0,
        rotateX: -12,
        transformPerspective: 900,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 84%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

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

  return (
    <section ref={sectionRef} id="menu" className="relative z-30 mx-auto max-w-[1180px] px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      <div data-menu-tabs className="mx-auto flex max-w-[940px] items-stretch rounded-full bg-sb p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.22)]" data-shield>
        {CATEGORIES.map((tab) => {
          const current = tab.id === category;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={current}
              className={`min-w-fit flex-1 whitespace-nowrap rounded-full px-3 font-ui text-[11px] font-extrabold tracking-[0.14em] transition-all duration-300 active:scale-95 sm:px-5 sm:text-[13px] ${
                current
                  ? "relative z-10 -my-1.5 bg-white py-3.5 text-sb shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
                  : "py-3 text-white hover:bg-white/10"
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
          className="absolute top-1/2 left-0 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-sb text-white shadow-lg transition duration-200 hover:scale-110 hover:bg-sb-bright active:scale-95 lg:grid xl:-left-3"
          onClick={() => shift(-1)}
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          aria-label="Next"
          className="absolute top-1/2 right-0 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-sb text-white shadow-lg transition duration-200 hover:scale-110 hover:bg-sb-bright active:scale-95 lg:grid xl:-right-3"
          onClick={() => shift(1)}
        >
          <Chevron dir="right" />
        </button>

        <div ref={gridRef} data-shield className="grid grid-cols-1 items-end gap-6 pt-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:px-10">
          {cards.map(({ product, featured: isFeatured, slot }) =>
            product ? (
              <div
                key={`${category}-${product.id}-${slot}`}
                data-menu-card
                className={
                  isFeatured
                    ? "z-10 lg:-translate-y-4"
                    : slot === 2
                      ? "hidden md:block"
                      : "hidden lg:block"
                }
              >
                <Tilt3D
                  maxTilt={isFeatured ? 9 : 7}
                  className={`rise group relative rounded-[24px] px-4 pb-8 transition-shadow duration-300 ${
                    isFeatured
                      ? "flex flex-col bg-gradient-to-b from-sb-bright via-sb to-sb-deep text-white shadow-[0_26px_52px_rgba(0,0,0,0.38)] hover:shadow-[0_34px_66px_rgba(0,168,98,0.28)] lg:min-h-[410px] lg:px-5 lg:pb-10"
                      : "flex flex-col bg-mist text-ink shadow-[0_14px_30px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_44px_rgba(0,0,0,0.28)] lg:min-h-[340px]"
                  }`}
                >
                  <div
                    className={`flex justify-center transition-transform duration-500 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.04] [transform:translateZ(26px)] ${
                      isFeatured ? "-mt-[96px]" : "-mt-[74px]"
                    }`}
                  >
                    <ProductVisual
                      visual={product.visual}
                      className={`w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.3)] ${
                        isFeatured ? "h-[218px]" : "h-[178px]"
                      }`}
                    />
                  </div>
                  <h3 className={`mt-2 text-center font-ui font-extrabold tracking-[0.08em] ${isFeatured ? "text-[17px]" : "text-[14px]"}`}>
                    {product.name.toUpperCase()}
                  </h3>
                  <p className={`text-center font-display font-bold leading-snug ${isFeatured ? "text-[18px] text-white/85" : "text-[14px] text-sb"}`}>
                    {inr(product.price)}
                  </p>
                  <div className={`mt-3 divide-y ${isFeatured ? "divide-white/25" : "divide-ink/10"}`}>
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
                      className="btn-sheen absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full bg-sb px-6 py-1.5 font-ui text-[10px] font-extrabold tracking-[0.14em] text-white shadow-[0_8px_18px_rgba(0,0,0,0.22)] transition duration-200 hover:scale-105 hover:bg-sb-deep active:scale-95"
                      onClick={() => add({ name: product.name, price: product.price, detail: detailFor(product) })}
                    >
                      ADD TO CART
                    </button>
                  )}
                  {isFeatured && (
                    <button
                      type="button"
                      className="btn-sheen absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full bg-white px-8 py-3 font-ui text-[12px] font-extrabold tracking-[0.16em] text-ink shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition duration-200 hover:scale-105 active:scale-95"
                      onClick={() => add({ name: product.name, price: product.price, detail: detailFor(product) })}
                    >
                      ADD TO CART
                    </button>
                  )}
                </Tilt3D>
              </div>
            ) : null,
          )}
        </div>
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
        className={`inline-flex max-w-[62%] items-center gap-1 transition hover:opacity-80 ${light ? "text-white" : "text-sb"}`}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span className="truncate">{value ? value.toUpperCase() : "OPTIONS"}</span>
        <span className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <Chevron />
        </span>
      </button>
      {open && (
        <ul className="dropdown-in absolute top-full right-0 z-30 mt-1 w-44 rounded-xl bg-white p-1 text-left text-ink shadow-2xl">
          {choices.map((choice) => (
            <li key={choice}>
              <button
                type="button"
                className="w-full rounded-lg px-3 py-2 text-left font-ui text-[11px] font-semibold tracking-wide transition hover:bg-mist hover:text-sb"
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
