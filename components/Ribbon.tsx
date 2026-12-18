export function Ribbon({ wide = false }: { wide?: boolean }) {
  const count = wide ? 8 : 4;
  return (
    <div className="overflow-hidden bg-sb py-2.5" aria-hidden>
      <div className={`flex items-center justify-between gap-8 px-6 ${wide ? "min-w-[160%]" : "mx-auto max-w-[1180px]"}`}>
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className="font-display text-[clamp(22px,2.5vw,36px)] font-extrabold tracking-[0.2em] text-white">
            STARBUCKS
          </span>
        ))}
      </div>
    </div>
  );
}
