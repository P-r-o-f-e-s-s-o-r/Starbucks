"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

/** Thin scroll-progress hairline pinned to the very top of the viewport. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const bar = barRef.current;
    if (!bar) return;

    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px] bg-white/5"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-sb via-sb-bright to-gold shadow-[0_0_12px_rgba(0,168,98,0.65)]"
      />
    </div>
  );
}

/**
 * Hardware-accelerated 3D perspective card with damped spring inertia
 * and a dynamic pointer-tracking specular sheen.
 */
export function Tilt3D({
  children,
  className = "",
  maxTilt = 8,
  glare = true,
  perspective = 950,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  perspective?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{
    rx: gsap.QuickToFunc;
    ry: gsap.QuickToFunc;
    y: gsap.QuickToFunc;
    gx?: gsap.QuickToFunc;
    gy?: gsap.QuickToFunc;
    go?: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = rootRef.current;
    const glareEl = glareRef.current;
    if (!el) return;

    const api: NonNullable<typeof apiRef.current> = {
      rx: gsap.quickTo(el, "rotationX", { duration: 0.45, ease: "power3.out" }),
      ry: gsap.quickTo(el, "rotationY", { duration: 0.45, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" }),
    };
    if (glare && glareEl) {
      api.gx = gsap.quickTo(glareEl, "xPercent", { duration: 0.35, ease: "power2.out" });
      api.gy = gsap.quickTo(glareEl, "yPercent", { duration: 0.35, ease: "power2.out" });
      api.go = gsap.quickTo(glareEl, "opacity", { duration: 0.3, ease: "power2.out" });
    }
    apiRef.current = api;
    gsap.set(el, { transformPerspective: perspective, transformStyle: "preserve-3d" });

    return () => {
      gsap.killTweensOf(el);
      if (glareEl) gsap.killTweensOf(glareEl);
      apiRef.current = null;
    };
  }, [glare, perspective]);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const api = apiRef.current;
    const el = rootRef.current;
    if (!api || !el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    api.ry((px - 0.5) * maxTilt * 2);
    api.rx((0.5 - py) * maxTilt * 2);
    api.y(-4);
    if (api.gx && api.gy && api.go) {
      api.gx((px - 0.5) * 100);
      api.gy((py - 0.5) * 100);
      api.go(1);
    }
  }

  function onLeave() {
    const api = apiRef.current;
    if (!api) return;
    api.rx(0);
    api.ry(0);
    api.y(0);
    if (api.go) api.go(0);
  }

  return (
    <div
      ref={rootRef}
      className={`relative [transform-style:preserve-3d] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
      {glare && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div
            ref={glareRef}
            className="absolute -inset-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,transparent_60%)] opacity-0"
          />
        </div>
      )}
    </div>
  );
}

/**
 * Scroll-linked parallax wrapper for floating accents (beans, watermarks).
 */
export function ParallaxLayer({
  children,
  className = "",
  speed = 40,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { y: -speed * 0.5, rotation: -rotate * 0.5 },
      {
        y: speed * 0.5,
        rotation: rotate * 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed, rotate]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
