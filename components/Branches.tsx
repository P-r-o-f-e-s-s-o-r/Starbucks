"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { Tilt3D } from "@/components/MotionPrimitives";
import { FEATURED_BRANCHES, MORE_BRANCHES, mapsHref, type Branch } from "@/lib/data";

export function Branches() {
  const [more, setMore] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const branches = more ? [...FEATURED_BRANCHES, ...MORE_BRANCHES] : FEATURED_BRANCHES;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-branch-banner]", {
        x: -32,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      });
      gsap.from("[data-branch-card]", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="branches" className="mx-auto grid max-w-[1100px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[78px_1fr] lg:py-16">
      <div data-branch-banner className="flex items-center justify-center rounded-sm bg-white py-4 shadow-[0_14px_30px_rgba(0,0,0,0.2)] lg:py-8">
        <span className="branches-title font-display text-2xl font-extrabold tracking-[0.18em] text-sb lg:text-[26px]">OUR BRANCHES</span>
      </div>
      <div>
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {branches.map((branch, index) => (
            <div key={branch.id} data-branch-card={index < 4 ? "" : undefined} className={index >= 4 ? "rise" : ""}>
              <BranchCard branch={branch} seed={index + 1} />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            type="button"
            className="font-ui text-sm font-semibold tracking-[0.2em] underline decoration-white/60 underline-offset-[6px] transition duration-200 hover:scale-105 hover:text-sb-bright hover:decoration-sb-bright active:scale-95"
            aria-expanded={more}
            onClick={() => setMore((value) => !value)}
          >
            {more ? "LESS" : "MORE"}
          </button>
        </div>
      </div>
    </section>
  );
}

function BranchCard({ branch, seed }: { branch: Branch; seed: number }) {
  return (
    <Tilt3D maxTilt={6} glare={false}>
      <a href={mapsHref(branch.query)} target="_blank" rel="noreferrer" className="group relative flex h-[126px] items-center">
        <div className="relative z-10 h-[126px] w-[42%] shrink-0 overflow-hidden rounded-[20px] bg-[#edf2ef] shadow-[0_14px_30px_rgba(0,0,0,0.26)] transition duration-300 group-hover:scale-[1.03]">
          <MapThumb seed={seed} />
        </div>
        <div className="-ml-4 flex h-[96px] flex-1 flex-col justify-center rounded-r-2xl bg-gradient-to-r from-sb to-sb-deep pr-5 pl-8 text-white shadow-[0_14px_30px_rgba(0,0,0,0.24)] transition duration-300 group-hover:translate-x-1.5 group-hover:shadow-[0_20px_38px_rgba(0,168,98,0.26)]">
          <p className="font-ui text-[13px] font-extrabold tracking-[0.14em]">{branch.city}</p>
          <p className="mt-1 text-[12px] leading-snug text-white/88">{branch.address}</p>
        </div>
      </a>
    </Tilt3D>
  );
}

function MapThumb({ seed }: { seed: number }) {
  const rnd = (n: number) => {
    let value = Math.imul((seed + 1) * 97 + n * 13, 2654435761);
    value = (value ^ (value >>> 16)) >>> 0;
    return (value % 1000) / 1000;
  };
  const px = 120 + rnd(3) * 16;
  const py = 56 + rnd(4) * 10;
  return (
    <svg viewBox="0 0 220 140" className="h-full w-full" aria-hidden>
      <rect width="220" height="140" fill="#e6eeea" />
      <path d={`M0 ${28 + rnd(1) * 16} C 60 ${12 + rnd(2) * 18}, 140 ${48 + rnd(3) * 12}, 220 ${30 + rnd(4) * 16}`} fill="none" stroke="#d5e4ee" strokeWidth="14" />
      <ellipse cx={48 + rnd(5) * 20} cy={36 + rnd(6) * 10} rx="28" ry="12" fill="#c5ddd4" />
      {Array.from({ length: 6 }, (_, index) => (
        <path key={`h-${index}`} d={`M0 ${16 + index * 20 + rnd(index) * 6} H 220`} stroke="white" strokeWidth={1.4 + rnd(index + 3)} />
      ))}
      {Array.from({ length: 5 }, (_, index) => (
        <path key={`v-${index}`} d={`M${22 + index * 42 + rnd(index + 2) * 8} 0 V 140`} stroke="white" strokeWidth={1.2 + rnd(index + 8)} />
      ))}
      <circle className="pin-pulse" cx={px} cy={py + 12} r="10" fill="#00a862" style={{ animationDelay: `${seed * 0.35}s` }} />
      <path d={`M${px} ${py + 2} l6 14 h-12z`} fill="#007a4d" />
      <circle cx={px} cy={py} r="3.2" fill="white" />
    </svg>
  );
}
