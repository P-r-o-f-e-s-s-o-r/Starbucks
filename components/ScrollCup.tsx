"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

const BASE_H = 580;

type Point = { x: number; y: number };

function cubic(a: Point, b: Point, c: Point, d: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
}

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
}

export default function ScrollCup() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!reduce && desktop) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    const journey = document.getElementById("journey");
    if (!el || !journey) return;

    const proxy = { p: 0 };

    const place = (progress: number) => {
      const hero = document.getElementById("cup-anchor-hero");
      const quality = document.getElementById("cup-anchor-quality");
      const menu = document.getElementById("menu-stage");
      if (!hero || !quality || !menu) return;
      const jr = journey.getBoundingClientRect();
      const box = (node: HTMLElement) => {
        const rect = node.getBoundingClientRect();
        return {
          x: rect.left - jr.left + rect.width / 2,
          y: rect.top - jr.top + rect.height / 2,
          h: rect.height,
        };
      };
      const heroBox = box(hero);
      const qualityBox = box(quality);
      const menuRect = menu.getBoundingClientRect();
      const leave = 0.4;
      let x = heroBox.x;
      let y = heroBox.y;
      let scale = heroBox.h / BASE_H;
      let rotX = 0;
      let rotY = 0;
      let rotZ = -2;

      if (progress > leave) {
        const t = (progress - leave) / (1 - leave);
        const underLeft = {
          x: menuRect.left - jr.left + menuRect.width * 0.16,
          y: menuRect.bottom - jr.top + 6,
        };
        const underRight = {
          x: menuRect.left - jr.left + menuRect.width * 0.72,
          y: menuRect.bottom - jr.top + 28,
        };
        const end = { x: qualityBox.x, y: qualityBox.y };
        const heroScale = heroBox.h / BASE_H;
        const endScale = qualityBox.h / BASE_H;
        if (t < 0.52) {
          const u = ease(t / 0.52);
          const side = { x: jr.width + 30, y: heroBox.y + (underLeft.y - heroBox.y) * 0.45 };
          const point = cubic(heroBox, side, underLeft, underRight, u);
          x = point.x;
          y = point.y;
          scale = heroScale * (1 - u) + heroScale * 0.4 * u;
          rotX = Math.sin(u * Math.PI) * 14;
          rotY = u * 42;
          rotZ = -2 + u * 12;
        } else {
          const u = ease((t - 0.52) / 0.48);
          const lift = { x: end.x + 40, y: underRight.y + (end.y - underRight.y) * 0.35 };
          const point = cubic(underRight, { x: underRight.x + 20, y: underRight.y + 10 }, lift, end, u);
          x = point.x;
          y = point.y;
          scale = heroScale * 0.4 * (1 - u) + endScale * u;
          rotX = Math.sin((1 - u) * Math.PI) * -10;
          rotY = 42 * (1 - u);
          rotZ = 10 * (1 - u);
        }
      }

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.opacity = "1";
      el.style.transform = `translate(-50%, -50%) perspective(980px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;

      if (progress > leave && progress < 0.86) {
        for (let step = 0; step < 12; step += 1) {
          const cup = el.getBoundingClientRect();
          let hit = false;
          document.querySelectorAll<HTMLElement>("[data-shield]").forEach((shield) => {
            const bounds = shield.getBoundingClientRect();
            const overlaps =
              cup.left < bounds.right - 12 &&
              cup.right > bounds.left + 12 &&
              cup.top < bounds.bottom - 10 &&
              cup.bottom > bounds.top + 18;
            if (overlaps) hit = true;
          });
          if (!hit) break;
          const nextTop = (parseFloat(el.style.top) || 0) + 32;
          el.style.top = `${nextTop}px`;
        }
      }
    };

    const tween = gsap.to(proxy, {
      p: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#journey",
        start: "top top",
        endTrigger: "#cup-anchor-quality",
        end: "center 46%",
        scrub: 0.65,
        invalidateOnRefresh: true,
        onUpdate: (self) => place(self.progress),
      },
      onUpdate: () => place(proxy.p),
    });

    place(0);
    journey.classList.add("cup-ready");

    const observer = new ResizeObserver(() => {
      ScrollTrigger.refresh();
      place(proxy.p);
    });
    observer.observe(journey);

    return () => {
      observer.disconnect();
      journey.classList.remove("cup-ready");
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} id="scroll-cup" className="pointer-events-none absolute top-0 left-0 z-20 h-[580px] w-[274px] opacity-0 will-change-transform" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/iced-cup.png" alt="" className="h-full w-full select-none object-contain drop-shadow-[0_26px_34px_rgba(0,0,0,0.42)]" />
    </div>
  );
}
