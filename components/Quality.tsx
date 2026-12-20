"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { SketchArrow } from "@/components/icons";
import { IcedCup } from "@/components/IcedCup";
import { ParallaxLayer } from "@/components/MotionPrimitives";
import { Ribbon } from "@/components/Ribbon";

export function Quality() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-quality-title]", {
        scale: 0.92,
        opacity: 0,
        y: 36,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });

      gsap.to("[data-quality-title]", {
        y: -38,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.from("[data-quality-copy]", {
        opacity: 0,
        y: 22,
        duration: 0.7,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%", once: true },
      });

      sectionRef.current?.querySelectorAll<SVGPathElement>("path[data-draw]").forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 68%", once: true },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-6 pb-8 lg:pb-16">
      <div className="relative mx-auto hidden min-h-[700px] max-w-[1180px] px-8 lg:block">
        <p data-shield data-quality-copy className="absolute top-[24%] left-4 z-40 max-w-[215px] text-[14px] font-light leading-relaxed text-white/88">
          At Starbucks, every sip is a journey into a world of rich, aromatic coffee perfection.
        </p>
        <SketchArrow className="pointer-events-none absolute top-[14%] left-[190px] z-40 w-28 -rotate-12 opacity-90" />

        <h2
          data-quality-title
          className="relative z-10 pt-8 text-center font-display text-[clamp(76px,8.2vw,116px)] font-extrabold leading-[0.88] tracking-[-0.03em] text-white will-change-transform"
        >
          UNMATCHED
          <br />
          QUALITY
        </h2>

        <div id="cup-anchor-quality" className="absolute top-[37%] left-1/2 h-[490px] w-[232px] -translate-x-1/2 -translate-y-1/2">
          <div className="quality-fallback cup-levitate h-full w-full">
            <IcedCup className="h-full w-full drop-shadow-[0_28px_36px_rgba(0,0,0,0.42)]" />
          </div>
        </div>

        <ParallaxLayer speed={-54} rotate={26} className="pointer-events-none absolute top-[6%] right-[5%]">
          <Image
            src="/beans.png"
            alt=""
            width={242}
            height={260}
            className="bean-float w-16 opacity-90 blur-[2px]"
            style={{ ["--r" as string]: "22deg", animationDelay: "-2s" }}
          />
        </ParallaxLayer>
        <ParallaxLayer speed={48} rotate={-22} className="pointer-events-none absolute top-[76%] left-[5%] z-40">
          <Image
            src="/beans.png"
            alt=""
            width={242}
            height={260}
            className="bean-float w-12 opacity-95 drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
            style={{ ["--r" as string]: "-26deg" }}
          />
        </ParallaxLayer>

        <div className="pointer-events-none absolute top-[66%] left-1/2 z-30 w-[150%] -translate-x-1/2 -rotate-[6.5deg] shadow-[0_14px_30px_rgba(0,0,0,0.28)]">
          <Ribbon wide />
        </div>

        <SketchArrow className="pointer-events-none absolute top-[74%] right-[255px] z-40 w-24 rotate-[110deg] opacity-90" />
        <p data-shield data-quality-copy className="absolute top-[81%] right-4 z-40 max-w-[250px] text-[14px] font-light leading-relaxed text-white/88">
          Starbucks redefines the coffee experience with every cup, blending quality, flavor, and comfort.
        </p>
      </div>

      <div className="mx-auto max-w-[1180px] px-5 lg:hidden">
        <h2 className="text-center font-display text-5xl font-extrabold leading-[0.88] tracking-[-0.04em]">
          UNMATCHED
          <br />
          QUALITY
        </h2>
        <IcedCup className="cup-levitate mx-auto mt-2 h-auto w-[220px]" />
        <p className="mx-auto mt-4 max-w-xs text-center text-sm font-light leading-relaxed text-white/85">
          At Starbucks, every sip is a journey into a world of rich, aromatic coffee perfection.
        </p>
        <div className="my-6 -mx-5">
          <Ribbon wide />
        </div>
        <p className="mx-auto max-w-xs text-center text-sm font-light leading-relaxed text-white/85">
          Starbucks redefines the coffee experience with every cup, blending quality, flavor, and comfort.
        </p>
      </div>
    </section>
  );
}
