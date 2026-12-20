"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { CartIcon } from "@/components/icons";
import { IcedCup } from "@/components/IcedCup";
import { Tilt3D } from "@/components/MotionPrimitives";
import { POPULAR, inr } from "@/lib/data";
import { useCart } from "@/lib/state";

export function Popular() {
  const { add } = useCart();
  const [lead, ...rest] = POPULAR;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-popular-badge]", {
        scaleX: 0.72,
        opacity: 0,
        duration: 0.65,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: sectionRef.current, start: "top 84%", once: true },
      });
      gsap.from("[data-popular-card]", {
        y: 44,
        opacity: 0,
        rotateX: -12,
        transformPerspective: 900,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 76%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="popular" className="relative mx-auto max-w-[1060px] px-4 pt-8 pb-16 sm:px-6 lg:pb-24">
      <div data-popular-badge className="mx-auto flex w-fit items-stretch shadow-[0_10px_28px_rgba(0,0,0,0.22)]">
        <div className="bg-white px-8 py-2.5 font-display text-xl font-extrabold tracking-[0.26em] text-ink sm:px-14 sm:text-2xl">
          POPULAR
        </div>
        <div className="w-8 bg-sb [clip-path:polygon(0_0,100%_0,62%_50%,100%_100%,0_100%)] sm:w-12" />
      </div>

      <div className="mt-16 grid items-end gap-14 sm:grid-cols-3 sm:gap-8">
        <article data-popular-card className="flex flex-col items-center">
          <Tilt3D maxTilt={10} glare={false}>
            <button
              type="button"
              className="group flex flex-col items-center"
              onClick={() => add({ name: lead.name, price: lead.price })}
              aria-label={`Add ${lead.name} to cart`}
            >
              <div className="relative grid h-60 w-56 place-items-end sm:h-64 sm:w-60">
                <div className="absolute inset-x-1 bottom-2 h-48 rounded-full bg-gradient-to-br from-sb-bright via-sb to-sb-deep shadow-[0_20px_38px_rgba(0,0,0,0.28)] transition duration-500 group-hover:scale-[1.06] group-hover:shadow-[0_28px_52px_rgba(0,168,98,0.34)] sm:h-52" />
                <IcedCup className="relative z-10 mx-auto h-64 w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.34)] transition duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-2 sm:h-72" />
                <span className="cart-badge-pulse absolute top-[52%] left-1/2 z-20 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink ring-4 ring-sb transition duration-300 group-hover:scale-115 group-active:scale-95">
                  <CartIcon />
                </span>
              </div>
              <span className="relative z-20 -mt-3 rounded-sm bg-white px-7 py-2 font-ui text-sm font-extrabold tracking-[0.14em] text-sb shadow-[0_10px_22px_rgba(0,0,0,0.24)] transition duration-300 group-hover:-translate-y-0.5">
                {lead.name.toUpperCase()}
              </span>
              <span className="mt-2 font-display text-lg font-bold text-white/85">{inr(lead.price)}</span>
            </button>
          </Tilt3D>
        </article>

        {rest.map((item) => (
          <article key={item.id} data-popular-card className="mx-auto flex w-full max-w-[260px] flex-col items-center">
            <Tilt3D maxTilt={9} className="group w-full rounded-[26px]">
              <div className="flex flex-col items-center">
                <IcedCup className="relative z-10 -mb-14 h-52 w-auto drop-shadow-[0_18px_26px_rgba(0,0,0,0.32)] transition duration-500 ease-out group-hover:-translate-y-3 group-hover:scale-[1.04]" />
                <div className="relative w-full rounded-[26px] bg-white px-3 pt-16 pb-6 text-center text-ink shadow-[0_18px_36px_rgba(0,0,0,0.24)] transition-shadow duration-300 group-hover:shadow-[0_28px_52px_rgba(0,0,0,0.36)]">
                  <div className="-mx-3 rounded-none bg-sb py-2.5 font-ui text-[13px] font-extrabold tracking-[0.14em] text-white shadow-sm">
                    {item.name.toUpperCase()}
                  </div>
                  <p className="mt-2.5 font-display text-lg font-bold text-ink/75">{inr(item.price)}</p>
                  <button
                    type="button"
                    className="btn-sheen absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full bg-sb px-6 py-2 font-ui text-[10px] font-extrabold tracking-[0.16em] text-white shadow-[0_8px_18px_rgba(0,0,0,0.22)] transition duration-200 hover:scale-105 hover:bg-sb-deep active:scale-95"
                    onClick={() => add({ name: item.name, price: item.price })}
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </Tilt3D>
          </article>
        ))}
      </div>
    </section>
  );
}
