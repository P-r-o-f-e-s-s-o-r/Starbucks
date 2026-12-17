"use client";

import { useState } from "react";
import { FEATURED_BRANCHES, MORE_BRANCHES, mapsHref, type Branch } from "@/lib/data";

export function Branches() {
  const [more, setMore] = useState(false);
  const branches = more ? [...FEATURED_BRANCHES, ...MORE_BRANCHES] : FEATURED_BRANCHES;

  return (
    <section id="branches" className="mx-auto grid max-w-[1100px] gap-8 px-4 py-12 md:px-6 lg:grid-cols-[92px_1fr] lg:py-20">
      <div className="flex items-center justify-center rounded-sm bg-white py-4 lg:py-0">
        <span className="branches-title font-display text-2xl font-extrabold tracking-[0.18em] text-sb lg:text-[28px]">OUR BRANCHES</span>
      </div>
      <div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {branches.map((branch, index) => (
            <BranchCard key={branch.id} branch={branch} seed={index + 1} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            type="button"
            className="font-ui text-sm font-semibold tracking-[0.18em] underline decoration-white/50 underline-offset-4"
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
    <a
      href={mapsHref(branch.query)}
      target="_blank"
      rel="noreferrer"
      className="group relative block pb-8"
    >
      <div className="overflow-hidden rounded-[22px] bg-[#e4ece7] shadow-[0_14px_34px_rgba(0,0,0,0.22)]">
        <MapThumb seed={seed} />
      </div>
      <div className="absolute bottom-2 left-8 right-3 rounded-xl bg-sb px-4 py-2.5 text-white shadow-lg transition group-hover:-translate-y-0.5">
        <p className="font-ui text-sm font-extrabold tracking-[0.14em]">{branch.city}</p>
        <p className="text-[12px] leading-snug text-white/90">{branch.address}</p>
        <p className="mt-1 font-ui text-[10px] font-bold tracking-[0.16em] text-gold">DIRECTIONS</p>
      </div>
    </a>
  );
}

function MapThumb({ seed }: { seed: number }) {
  const rnd = (n: number) => {
    let value = Math.imul((seed + 1) * 97 + n * 13, 2654435761);
    value = (value ^ (value >>> 16)) >>> 0;
    return (value % 1000) / 1000;
  };
  return (
    <svg viewBox="0 0 320 180" className="h-40 w-full" aria-hidden>
      <rect width="320" height="180" fill="#e7eeea" />
      <path d={`M0 ${30 + rnd(1) * 40} C 80 ${10 + rnd(2) * 30}, 180 ${70 + rnd(3) * 20}, 320 ${40 + rnd(4) * 30}`} fill="none" stroke="#d5e3ea" strokeWidth="16" />
      <ellipse cx={70 + rnd(5) * 40} cy={50 + rnd(6) * 30} rx="36" ry="18" fill="#c9ddd2" />
      {Array.from({ length: 6 }, (_, index) => (
        <path
          key={`h-${index}`}
          d={`M0 ${24 + index * 26 + rnd(index) * 8} H 320`}
          stroke="white"
          strokeWidth={1.5 + rnd(index + 8) * 2.5}
        />
      ))}
      {Array.from({ length: 5 }, (_, index) => (
        <path
          key={`v-${index}`}
          d={`M${30 + index * 60 + rnd(index + 2) * 16} 0 V 180`}
          stroke="white"
          strokeWidth={1.4 + rnd(index + 12)}
        />
      ))}
      <path d={`M${150 + rnd(3) * 40} ${70 + rnd(4) * 20} l8 18 h-16z`} fill="#008248" />
      <circle cx={150 + rnd(3) * 40} cy={68 + rnd(4) * 20} r="4" fill="white" />
    </svg>
  );
}
