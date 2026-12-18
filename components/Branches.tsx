"use client";

import { useState } from "react";
import { FEATURED_BRANCHES, MORE_BRANCHES, mapsHref, type Branch } from "@/lib/data";

export function Branches() {
  const [more, setMore] = useState(false);
  const branches = more ? [...FEATURED_BRANCHES, ...MORE_BRANCHES] : FEATURED_BRANCHES;

  return (
    <section id="branches" className="mx-auto grid max-w-[1100px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[78px_1fr] lg:py-16">
      <div className="flex items-center justify-center rounded-sm bg-white py-4 lg:py-8">
        <span className="branches-title font-display text-2xl font-extrabold tracking-[0.18em] text-sb lg:text-[26px]">OUR BRANCHES</span>
      </div>
      <div>
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {branches.map((branch, index) => (
            <BranchCard key={branch.id} branch={branch} seed={index + 1} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            type="button"
            className="font-ui text-sm font-semibold tracking-[0.2em] underline decoration-white/60 underline-offset-[6px]"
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
    <a href={mapsHref(branch.query)} target="_blank" rel="noreferrer" className="group relative block h-[118px]">
      <div className="absolute top-0 left-0 h-full w-[58%] overflow-hidden rounded-[18px] bg-[#e7eeea] shadow-[0_12px_28px_rgba(0,0,0,0.22)]">
        <MapThumb seed={seed} />
      </div>
      <div className="absolute top-1/2 right-0 w-[58%] -translate-y-1/2 rounded-xl bg-sb px-4 py-3 text-white shadow-lg transition group-hover:-translate-y-[52%]">
        <p className="font-ui text-[13px] font-extrabold tracking-[0.14em]">{branch.city}</p>
        <p className="mt-0.5 text-[12px] leading-snug text-white/90">{branch.address}</p>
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
      <path d={`M${120 + rnd(3) * 16} ${58 + rnd(4) * 10} l6 14 h-12z`} fill="#00704A" />
      <circle cx={120 + rnd(3) * 16} cy={56 + rnd(4) * 10} r="3.2" fill="white" />
    </svg>
  );
}
