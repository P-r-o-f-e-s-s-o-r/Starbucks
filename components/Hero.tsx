"use client";

import Image from "next/image";
import { useState } from "react";
import { IcedCup } from "@/components/IcedCup";
import { HERO_DRINKS, inr } from "@/lib/data";
import { useCart } from "@/lib/state";

export function Hero() {
  const [index, setIndex] = useState(0);
  const drink = HERO_DRINKS[index];
  const { add } = useCart();

  return (
    <section id="top" className="relative mx-auto max-w-[1180px] px-4 pb-6 pt-2 sm:px-6 lg:px-8 lg:pb-2 lg:pt-3">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-2">
        <div className="relative z-10">
          <p className="font-ui text-[11px] font-medium tracking-[0.26em] text-white/75 sm:text-xs">WHERE EVERY CUP TELLS A STORY.</p>
          <h1 className="mt-3 whitespace-nowrap font-display text-[clamp(32px,4.15vw,58px)] font-extrabold leading-none tracking-[-0.03em] text-white">
            WHAT’S <span className="text-sb-bright">YOURS?</span>
          </h1>

          <div key={drink.id} className="rise">
            <p className="mt-6 font-ui text-[13px] font-extrabold tracking-[0.14em] sm:text-sm">{drink.kicker}</p>
            <p className="mt-3 max-w-[440px] text-[14px] font-light leading-relaxed text-white/80 sm:text-[15px]">{drink.description}</p>
            <div className="mt-6 flex items-baseline gap-4">
              <span className="font-ui text-[11px] font-semibold tracking-[0.22em] text-gold">BEST RATING</span>
              <span className="font-display text-[40px] font-extrabold leading-none text-sb-bright sm:text-[46px]">{inr(drink.price)}</span>
            </div>
            <button
              type="button"
              className="mt-6 rounded-full bg-white px-8 py-3 font-ui text-[13px] font-bold tracking-[0.16em] text-ink shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5"
              onClick={() => add({ name: drink.name, price: drink.price, detail: "Tall" })}
            >
              ADD TO CART
            </button>
          </div>

          <div className="mt-8 flex items-end">
            <button
              type="button"
              className="relative z-10 grid h-[84px] w-[84px] place-items-center rounded-full bg-white shadow-[0_10px_24px_rgba(0,0,0,0.22)]"
              aria-label={`Selected ${drink.name}`}
              onClick={() => setIndex(index)}
            >
              <IcedCup className="h-16 w-16" />
            </button>
            <div className="-ml-5 flex h-[62px] items-center gap-3 rounded-full bg-sb pr-4 pl-8">
              {HERO_DRINKS.map((item, itemIndex) =>
                itemIndex === index ? null : (
                  <button
                    key={item.id}
                    type="button"
                    className="grid h-12 w-12 place-items-center"
                    aria-label={`Show ${item.name}`}
                    onClick={() => setIndex(itemIndex)}
                  >
                    <IcedCup className="h-12 w-12" />
                  </button>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[500px] lg:h-[560px]">
          <div className="absolute inset-y-0 right-0 left-[8%] rounded-[42px] bg-sb shadow-[0_24px_50px_rgba(0,0,0,0.22)] sm:left-[12%] lg:left-[16%]" />

          <div
            id="cup-anchor-hero"
            className="absolute top-[48%] left-1/2 h-[330px] w-[210px] -translate-x-1/2 -translate-y-1/2 sm:h-[420px] sm:w-[266px] lg:left-[2%] lg:h-[500px] lg:w-[318px] lg:translate-x-0"
          >
            <div className="hero-fallback h-full w-full">
              <IcedCup priority className="h-full w-full drop-shadow-[0_22px_28px_rgba(0,0,0,0.35)]" />
            </div>
          </div>

          <Image
            src="/beans.png"
            alt=""
            width={120}
            height={90}
            className="bean-float pointer-events-none absolute top-[14%] left-[6%] w-9 opacity-80 blur-[0.4px] lg:left-[0%]"
            style={{ ["--r" as string]: "-18deg" }}
          />
          <Image
            src="/beans.png"
            alt=""
            width={120}
            height={90}
            className="bean-float pointer-events-none absolute top-[8%] right-[16%] w-8 opacity-70 blur-[1.5px]"
            style={{ ["--r" as string]: "24deg", animationDelay: "-2.4s" }}
          />
          <Image
            src="/beans.png"
            alt=""
            width={120}
            height={90}
            className="bean-float pointer-events-none absolute right-[6%] bottom-[16%] w-7 opacity-60 blur-[2px]"
            style={{ ["--r" as string]: "12deg", animationDelay: "-4s" }}
          />

          <div className="pointer-events-none absolute inset-y-8 right-2 z-30 hidden items-center gap-1 sm:flex lg:right-3">
            <span className="vtext font-display text-[clamp(28px,3.4vw,46px)] font-extrabold leading-none tracking-[0.12em] text-white">
              FRAPPUCCINO
            </span>
            <span
              className="vtext font-display text-[clamp(28px,3.4vw,46px)] font-semibold leading-none tracking-[0.12em] text-transparent"
              style={{ WebkitTextStroke: "1.15px rgba(255,255,255,0.95)" }}
            >
              FRAPPUCCINO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
