"use client";

import { useState } from "react";
import { HERO_DRINKS, inr } from "@/lib/data";
import { useCart, useFlavor } from "@/lib/state";
import { ProductVisual } from "@/components/visuals";

export function Hero() {
  const [index, setIndex] = useState(0);
  const drink = HERO_DRINKS[index];
  const { setFlavor } = useFlavor();
  const { add } = useCart();

  function choose(next: number) {
    setIndex(next);
    setFlavor(HERO_DRINKS[next].flavor);
  }

  return (
    <section id="top" className="relative mx-auto grid max-w-[1240px] items-center gap-6 px-4 pb-6 pt-2 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:pt-4">
      <div>
        <p className="font-ui text-[11px] font-semibold tracking-[0.22em] text-white/80 md:text-xs">WHERE EVERY CUP TELLS A STORY.</p>
        <h1 className="mt-2 font-display text-[clamp(46px,6.4vw,88px)] font-extrabold leading-[0.88] tracking-tight text-white">
          WHAT’S <span className="text-sb">YOURS?</span>
        </h1>
        <div key={drink.id} className="rise">
          <p className="mt-6 font-ui text-sm font-extrabold tracking-[0.14em] md:text-[15px]">{drink.kicker}</p>
          <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-white/78 md:text-[15px]">{drink.description}</p>
          <div className="mt-6">
            <p className="font-ui text-xs font-bold tracking-[0.2em] text-gold">BEST RATING</p>
            <p className="font-display text-4xl font-extrabold md:text-5xl">{inr(drink.price)}</p>
          </div>
          <button
            type="button"
            className="mt-6 rounded-full bg-white px-8 py-3 font-ui text-sm font-extrabold tracking-[0.16em] text-ink shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5"
            onClick={() => add({ name: drink.name, price: drink.price, detail: "Tall" })}
          >
            ADD TO CART
          </button>
        </div>

        <div className="mt-8 flex items-center">
          <button
            type="button"
            className="relative z-10 grid h-[76px] w-[76px] place-items-center rounded-full bg-white shadow-xl"
            aria-label={`Selected ${drink.name}`}
            onClick={() => choose(index)}
          >
            <ProductVisual visual="cup" flavor={drink.flavor} className="h-14 w-14 object-contain" />
          </button>
          <div className="-ml-6 flex h-16 items-center gap-3 rounded-full bg-sb pl-10 pr-4">
            {HERO_DRINKS.map((item, itemIndex) =>
              itemIndex === index ? null : (
                <button
                  key={item.id}
                  type="button"
                  className="grid h-12 w-12 place-items-center rounded-full opacity-80 transition hover:opacity-100"
                  aria-label={`Show ${item.name}`}
                  onClick={() => choose(itemIndex)}
                >
                  <ProductVisual visual="cup" flavor={item.flavor} className="h-11 w-11 object-contain" />
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="relative min-h-[420px] overflow-hidden rounded-[36px] bg-sb shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:min-h-[480px] lg:min-h-[540px]">
        <div id="cup-anchor-hero" className="absolute left-[4%] top-[6%] h-[80%] w-[64%]" />
        <div className="pointer-events-none absolute inset-y-6 right-3 hidden items-center gap-1 md:flex sm:right-5 sm:gap-2">
          <span className="vtext font-display text-[clamp(22px,3.5vh,46px)] font-extrabold leading-none tracking-[0.14em] text-white">FRAPPUCCINO</span>
          <span
            className="vtext font-display text-[clamp(22px,3.5vh,46px)] font-extrabold leading-none tracking-[0.14em] text-transparent"
            style={{ WebkitTextStroke: "1.25px rgba(255,255,255,0.92)" }}
          >
            FRAPPUCCINO
          </span>
        </div>
        <span className="bean right-[18%] top-[10%] h-8 w-12 opacity-90" style={{ ["--r" as string]: "18deg" }} />
        <span className="bean bottom-[14%] left-[8%] h-7 w-10 blur-[1px]" style={{ ["--r" as string]: "-24deg", animationDelay: "-2s" }} />
        <span className="bean right-[30%] top-[6%] h-5 w-8 opacity-70 blur-[2px]" style={{ ["--r" as string]: "40deg", animationDelay: "-3s" }} />
      </div>
    </section>
  );
}
