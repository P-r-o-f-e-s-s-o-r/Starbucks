"use client";

import type { FlavorId, VisualKind } from "@/lib/data";
import { useShots } from "@/lib/state";

const TINT: Record<FlavorId, string> = {
  mocha: "#6b3a1e",
  caramel: "#d08a3a",
  vanilla: "#f3e6cf",
  hazelnut: "#a86b3c",
  coffee: "#3a2418",
};

export function ProductVisual({
  visual,
  flavor = "mocha",
  className = "h-full w-full object-contain",
}: {
  visual: VisualKind;
  flavor?: FlavorId;
  className?: string;
}) {
  const shots = useShots();
  if (visual === "cup" && shots[flavor]) {
    return (
      // Snapshot is a runtime canvas data URL, which next/image cannot optimize.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={shots[flavor]} alt="" className={className} />
    );
  }
  if (visual === "cup") return <CupFallback flavor={flavor} className={className} />;
  return <Mark kind={visual} className={className} />;
}

export function CupFallback({ flavor = "mocha", className = "" }: { flavor?: FlavorId; className?: string }) {
  const tint = TINT[flavor];
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden>
      <ellipse cx="100" cy="236" rx="46" ry="10" fill="rgba(0,0,0,0.18)" />
      <path d="M58 78h84l-8 132c-1 14-12 24-34 24s-33-10-34-24L58 78z" fill="url(#cupGlass)" stroke="rgba(255,255,255,0.55)" />
      <path d="M66 96h68l-6 104c-1 10-9 16-28 16s-27-6-28-16L66 96z" fill={tint} />
      <path d="M70 118c16 10 44-8 60 4 6 4 8 12 6 20-18-8-40 10-58 2-6-14-8-20-8-26z" fill="#f3e6d4" opacity="0.85" />
      <path d="M78 150c14 16 34 8 48 18" fill="none" stroke="#f7efe4" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="100" cy="86" rx="40" ry="16" fill="#f7f2e8" />
      <path d="M78 84c6-16 14-22 22-22 8 6 16 6 24 16 6 8 4 16-2 20-12-6-22 4-34 0-8-4-12-8-10-14z" fill="#fffaf3" />
      <path d="M86 70c8 10 18 8 28 16" fill="none" stroke="#5a341c" strokeWidth="3" strokeLinecap="round" />
      <path d="M92 48c2 10 6 28 8 46" stroke="#008248" strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="150" r="26" fill="#fff" />
      <image href="/siren.png" x="78" y="128" width="44" height="44" />
      <defs>
        <linearGradient id="cupGlass" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="0.45" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.28)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Mark({ kind, className }: { kind: VisualKind; className: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <ellipse cx="100" cy="190" rx="48" ry="10" fill="rgba(0,0,0,0.12)" />
      {kind === "croissant" && (
        <path d="M40 130c20-60 100-70 130-10-30 8-40 28-70 28S60 140 40 130z" fill="#e6c48a" stroke="#8a5a2a" strokeWidth="3" />
      )}
      {kind === "bread" && (
        <path d="M48 150c0-40 24-64 52-64s52 24 52 64v16H48v-16z" fill="#c9843a" />
      )}
      {kind === "cake" && (
        <>
          <rect x="78" y="70" width="44" height="70" rx="22" fill="#5a341c" />
          <circle cx="100" cy="68" r="16" fill="#f2c1c7" />
        </>
      )}
      {kind === "cookie" && <circle cx="100" cy="120" r="46" fill="#c9843a" />}
      {kind === "bag" && (
        <path d="M60 70h80l8 100H52L60 70z" fill="#12362f" />
      )}
      {kind === "tin" && <rect x="62" y="64" width="76" height="100" rx="8" fill="#006241" />}
      {kind === "bottle" && (
        <path d="M84 50h32v24l16 96H68L84 74V50z" fill="#0a2326" />
      )}
      {kind === "tumbler" && <path d="M70 60h60l-8 110H78L70 60z" fill="#006241" />}
      {kind === "mug" && (
        <>
          <rect x="62" y="70" width="70" height="80" rx="8" fill="#f6f3ec" stroke="#006241" strokeWidth="4" />
          <path d="M132 90h16a16 16 0 0 1 0 32h-16" fill="none" stroke="#006241" strokeWidth="4" />
        </>
      )}
      {kind === "tote" && <path d="M58 80h84l-8 90H66L58 80zm16-8c0-16 12-24 26-24s26 8 26 24" fill="#008248" />}
      <image href="/siren.png" x="78" y="96" width="44" height="44" />
    </svg>
  );
}
