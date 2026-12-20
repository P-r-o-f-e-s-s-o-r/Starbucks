export function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M6 7h15l-1.6 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L5.2 4.8H3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19.2c1.4-2.6 3.6-3.8 6.5-3.8s5.1 1.2 6.5 3.8" strokeLinecap="round" />
    </svg>
  );
}

export function Chevron({ dir = "down" }: { dir?: "down" | "left" | "right" }) {
  const rotate = dir === "left" ? "rotate-90" : dir === "right" ? "-rotate-90" : "";
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${rotate}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3 6l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SketchArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 90" className={className} fill="none" aria-hidden>
      <path
        data-draw
        d="M14 62C28 18 62 12 92 28c14 8 24 8 34 2"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path data-draw d="M112 16c6 6 14 12 16 16-8 1-14 6-18 12" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
