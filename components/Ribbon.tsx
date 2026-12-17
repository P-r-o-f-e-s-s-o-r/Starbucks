export function Ribbon() {
  const word = "STARBUCKS";
  const row = Array.from({ length: 8 }, (_, index) => (
    <span key={index} className="px-7 font-display text-[clamp(26px,3.4vw,46px)] font-extrabold tracking-[0.18em] text-white">
      {word}
    </span>
  ));
  return (
    <div className="overflow-hidden bg-sb py-2" aria-hidden>
      <div className="marquee flex w-max items-center">
        {row}
        {row}
      </div>
    </div>
  );
}
