export function Ribbon({ wide = false, reverse = false }: { wide?: boolean; reverse?: boolean }) {
  const words = Array.from({ length: wide ? 8 : 6 }, (_, index) => (
    <span
      key={index}
      className="shrink-0 px-8 font-display text-[clamp(22px,2.5vw,36px)] font-extrabold tracking-[0.2em] text-white"
    >
      STARBUCKS
    </span>
  ));

  return (
    <div className="overflow-hidden bg-sb py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.2)]" aria-hidden>
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        <div className="flex shrink-0 items-center">{words}</div>
        <div className="flex shrink-0 items-center">{words}</div>
      </div>
    </div>
  );
}
