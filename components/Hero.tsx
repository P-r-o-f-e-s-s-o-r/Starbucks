"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IcedCup } from "@/components/IcedCup";
import { ParallaxLayer } from "@/components/MotionPrimitives";
import { HERO_DRINKS, inr } from "@/lib/data";
import { useCart } from "@/lib/state";

export function Hero() {
  const [index, setIndex] = useState(0);
  const drink = HERO_DRINKS[index];
  const { add } = useCart();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const beansRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{
    cardRX: gsap.QuickToFunc;
    cardRY: gsap.QuickToFunc;
    titleX: gsap.QuickToFunc;
    titleY: gsap.QuickToFunc;
    beansX: gsap.QuickToFunc;
    beansY: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (!cardRef.current || !titleRef.current || !beansRef.current) return;

    gsap.set(cardRef.current, { transformPerspective: 1100, transformStyle: "preserve-3d" });
    apiRef.current = {
      cardRX: gsap.quickTo(cardRef.current, "rotationX", { duration: 0.65, ease: "power3.out" }),
      cardRY: gsap.quickTo(cardRef.current, "rotationY", { duration: 0.65, ease: "power3.out" }),
      titleX: gsap.quickTo(titleRef.current, "x", { duration: 0.75, ease: "power3.out" }),
      titleY: gsap.quickTo(titleRef.current, "y", { duration: 0.75, ease: "power3.out" }),
      beansX: gsap.quickTo(beansRef.current, "x", { duration: 0.85, ease: "power3.out" }),
      beansY: gsap.quickTo(beansRef.current, "y", { duration: 0.85, ease: "power3.out" }),
    };

    return () => {
      apiRef.current = null;
    };
  }, []);

  function onStageMove(event: React.PointerEvent<HTMLElement>) {
    const api = apiRef.current;
    const stage = stageRef.current;
    if (!api || !stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    api.cardRY(nx * 9);
    api.cardRX(-ny * 7);
    api.titleX(nx * -18);
    api.titleY(ny * -14);
    api.beansX(nx * 34);
    api.beansY(ny * 26);
  }

  function onStageLeave() {
    const api = apiRef.current;
    if (!api) return;
    api.cardRX(0);
    api.cardRY(0);
    api.titleX(0);
    api.titleY(0);
    api.beansX(0);
    api.beansY(0);
  }

  return (
    <section
      id="top"
      ref={stageRef}
      onPointerMove={onStageMove}
      onPointerLeave={onStageLeave}
      className="relative mx-auto max-w-[1180px] px-4 pb-6 pt-2 sm:px-6 lg:px-8 lg:pb-2 lg:pt-3"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-2">
        <div className="relative z-10">
          <p className="text-rise font-ui text-[11px] font-medium tracking-[0.26em] text-white/75 sm:text-xs">
            WHERE EVERY CUP TELLS A STORY.
          </p>
          <h1
            className="text-rise mt-3 whitespace-nowrap font-display text-[clamp(32px,4.15vw,58px)] font-extrabold leading-none tracking-[-0.03em] text-white"
            style={{ animationDelay: "90ms" }}
          >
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
              className="btn-sheen mt-6 rounded-full bg-white px-8 py-3 font-ui text-[13px] font-bold tracking-[0.16em] text-ink shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,0,0,0.3)] active:translate-y-0 active:scale-95"
              onClick={() => add({ name: drink.name, price: drink.price, detail: "Tall" })}
            >
              ADD TO CART
            </button>
          </div>

          <div
            className="text-rise mt-10 inline-flex items-center gap-3 rounded-[20px] bg-sb py-2 pr-5 pl-6 shadow-[0_14px_30px_rgba(0,0,0,0.25)]"
            style={{ animationDelay: "220ms" }}
          >
            <button
              type="button"
              className="relative z-10 -my-5 mr-2 grid h-[88px] w-[88px] shrink-0 place-items-center rounded-full bg-white shadow-[0_12px_26px_rgba(0,0,0,0.28)] transition duration-300 hover:scale-108 active:scale-95"
              aria-label={`Selected ${drink.name}`}
              onClick={() => setIndex(index)}
            >
              <IcedCup key={drink.id} className="rise h-[74px] w-auto" />
            </button>
            <div className="flex items-center gap-4">
              {HERO_DRINKS.map((item, itemIndex) =>
                itemIndex === index ? null : (
                  <button
                    key={item.id}
                    type="button"
                    className="grid h-14 w-14 place-items-center rounded-full transition duration-300 hover:-translate-y-1 hover:scale-115 active:scale-95"
                    aria-label={`Show ${item.name}`}
                    onClick={() => setIndex(itemIndex)}
                  >
                    <IcedCup className="h-[52px] w-auto drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)]" />
                  </button>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="relative h-[440px] sm:h-[520px] lg:h-[590px]">
          <div
            ref={cardRef}
            className="hero-card-in absolute inset-y-2 right-0 left-[10%] overflow-hidden rounded-[42px] bg-gradient-to-br from-sb-bright via-sb to-sb-deep shadow-[0_28px_60px_rgba(0,0,0,0.32)] sm:left-[14%] lg:left-[18%]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/15 blur-3xl"
            />
          </div>

          <div
            id="cup-anchor-hero"
            className="absolute top-[48%] left-1/2 h-[390px] w-[200px] -translate-x-1/2 -translate-y-1/2 sm:h-[480px] sm:w-[240px] lg:left-[-2%] lg:h-[580px] lg:w-[290px] lg:translate-x-0"
          >
            <div className="hero-fallback cup-levitate h-full w-full">
              <IcedCup key={drink.id} priority className="rise h-full w-full drop-shadow-[0_26px_32px_rgba(0,0,0,0.42)]" />
            </div>
          </div>

          <div ref={beansRef} className="pointer-events-none absolute inset-0">
            <ParallaxLayer speed={-46} rotate={24} className="absolute top-[18%] left-[0%] lg:left-[-7%]">
              <Image
                src="/beans.png"
                alt=""
                width={242}
                height={260}
                className="bean-float w-10 opacity-90 blur-[1.2px] sm:w-12"
                style={{ ["--r" as string]: "-22deg" }}
              />
            </ParallaxLayer>
            <ParallaxLayer speed={58} rotate={-28} className="absolute top-[-1%] right-[-2%] z-30">
              <Image
                src="/beans.png"
                alt=""
                width={242}
                height={260}
                className="bean-float w-16 opacity-90 blur-[2px] sm:w-20"
                style={{ ["--r" as string]: "26deg", animationDelay: "-2.2s" }}
              />
            </ParallaxLayer>
            <ParallaxLayer speed={-34} rotate={18} className="absolute bottom-[12%] left-[38%] z-30">
              <Image
                src="/beans.png"
                alt=""
                width={242}
                height={260}
                className="bean-float w-12 drop-shadow-[0_12px_18px_rgba(0,0,0,0.35)] sm:w-14"
                style={{ ["--r" as string]: "18deg", animationDelay: "-3.6s" }}
              />
            </ParallaxLayer>
            <ParallaxLayer speed={42} rotate={-16} className="absolute right-[24%] bottom-[-5%] z-30">
              <Image
                src="/beans.png"
                alt=""
                width={242}
                height={260}
                className="bean-float w-12 opacity-90 blur-[1px] sm:w-14"
                style={{ ["--r" as string]: "-14deg", animationDelay: "-5s" }}
              />
            </ParallaxLayer>
          </div>

          <div
            ref={titleRef}
            className="pointer-events-none absolute inset-y-6 right-3 z-30 hidden items-center gap-1.5 sm:flex lg:right-5"
          >
            <span className="vtext font-display text-[clamp(30px,3.6vw,48px)] font-extrabold leading-none tracking-[0.1em] text-white drop-shadow-[0_8px_18px_rgba(0,0,0,0.2)]">
              FRAPPUCCINO
            </span>
            <span
              className="vtext font-display text-[clamp(30px,3.6vw,48px)] font-semibold leading-none tracking-[0.1em] text-transparent"
              style={{ WebkitTextStroke: "1.25px rgba(255,255,255,0.9)" }}
            >
              FRAPPUCCINO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
