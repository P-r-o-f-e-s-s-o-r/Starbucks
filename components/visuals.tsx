import type { VisualKind } from "@/lib/data";
import { IcedCup } from "@/components/IcedCup";

export function ProductVisual({
  visual,
  className = "h-full w-full object-contain",
}: {
  visual: VisualKind;
  className?: string;
}) {
  if (visual === "cup") return <IcedCup className={className} />;
  return <Mark kind={visual} className={className} />;
}

function Mark({ kind, className }: { kind: VisualKind; className: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <ellipse cx="100" cy="190" rx="48" ry="10" fill="rgba(0,0,0,0.12)" />
      {kind === "croissant" && (
        <path d="M40 130c20-60 100-70 130-10-30 8-40 28-70 28S60 140 40 130z" fill="#e6c48a" stroke="#8a5a2a" strokeWidth="3" />
      )}
      {kind === "bread" && <path d="M48 150c0-40 24-64 52-64s52 24 52 64v16H48v-16z" fill="#c9843a" />}
      {kind === "cake" && (
        <>
          <rect x="78" y="70" width="44" height="70" rx="22" fill="#5a341c" />
          <circle cx="100" cy="68" r="16" fill="#f2c1c7" />
        </>
      )}
      {kind === "cookie" && <circle cx="100" cy="120" r="46" fill="#c9843a" />}
      {kind === "bag" && <path d="M60 70h80l8 100H52L60 70z" fill="#12362f" />}
      {kind === "tin" && <rect x="62" y="64" width="76" height="100" rx="8" fill="#006241" />}
      {kind === "bottle" && <path d="M84 50h32v24l16 96H68L84 74V50z" fill="#0a2326" />}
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
