import Image from "next/image";

export function IcedCup({
  className = "h-auto w-full",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/iced-cup.png"
      alt=""
      width={426}
      height={900}
      priority={priority}
      className={`pointer-events-none select-none object-contain ${className}`}
    />
  );
}
