import Image from "next/image";
import { SketchArrow } from "@/components/icons";
import { IcedCup } from "@/components/IcedCup";
import { Ribbon } from "@/components/Ribbon";

export function Quality() {
  return (
    <section className="relative overflow-hidden pt-6 pb-8 lg:pb-16">
      <div className="relative mx-auto hidden min-h-[720px] max-w-[1180px] px-8 lg:block">
        <p data-shield className="absolute top-[18%] left-0 z-40 max-w-[210px] text-[14px] font-light leading-relaxed text-white/88">
          At Starbucks, every sip is a journey into a world of rich, aromatic coffee perfection.
        </p>
        <SketchArrow className="pointer-events-none absolute top-[4%] left-[200px] z-40 w-32" />

        <h2 className="relative z-10 pt-6 text-center font-display text-[clamp(72px,8vw,112px)] font-extrabold leading-[0.84] tracking-[-0.04em]">
          UNMATCHED
          <br />
          QUALITY
        </h2>

        <div id="cup-anchor-quality" className="absolute top-[46%] left-1/2 h-[520px] w-[328px] -translate-x-1/2 -translate-y-[58%]">
          <div className="quality-fallback h-full w-full">
            <IcedCup className="h-full w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]" />
          </div>
        </div>

        <Image
          src="/beans.png"
          alt=""
          width={110}
          height={80}
          className="bean-float pointer-events-none absolute top-[10%] left-[7%] w-12 opacity-80 blur-[0.3px]"
          style={{ ["--r" as string]: "-20deg" }}
        />
        <Image
          src="/beans.png"
          alt=""
          width={120}
          height={90}
          className="bean-float pointer-events-none absolute top-[6%] right-[8%] w-14 opacity-75 blur-[1px]"
          style={{ ["--r" as string]: "22deg", animationDelay: "-2s" }}
        />

        <div className="pointer-events-none absolute top-[73%] left-1/2 z-30 w-[150%] -translate-x-1/2 -rotate-[7deg]">
          <Ribbon wide />
        </div>

        <SketchArrow className="pointer-events-none absolute top-[80%] right-[230px] z-40 w-28 -scale-x-100" />
        <p data-shield className="absolute top-[90%] right-0 z-40 max-w-[260px] text-[14px] font-light leading-relaxed text-white/88">
          Starbucks redefines the coffee experience with every cup, blending quality, flavor, and comfort.
        </p>
      </div>

      <div className="mx-auto max-w-[1180px] px-5 lg:hidden">
        <h2 className="text-center font-display text-5xl font-extrabold leading-[0.88] tracking-[-0.04em]">
          UNMATCHED
          <br />
          QUALITY
        </h2>
        <IcedCup className="mx-auto mt-2 h-auto w-[220px]" />
        <p className="mx-auto mt-4 max-w-xs text-center text-sm font-light leading-relaxed text-white/85">
          At Starbucks, every sip is a journey into a world of rich, aromatic coffee perfection.
        </p>
        <div className="my-6 -mx-5">
          <Ribbon wide />
        </div>
        <p className="mx-auto max-w-xs text-center text-sm font-light leading-relaxed text-white/85">
          Starbucks redefines the coffee experience with every cup, blending quality, flavor, and comfort.
        </p>
      </div>
    </section>
  );
}
