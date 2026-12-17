import { SketchArrow } from "@/components/icons";
import { Ribbon } from "@/components/Ribbon";
import { ProductVisual } from "@/components/visuals";

export function Quality() {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-20">
      <p className="relative z-20 mx-auto mb-8 max-w-xs px-6 text-center text-sm font-light leading-relaxed text-white/85 md:absolute md:left-[6%] md:top-[30%] md:mb-0 md:max-w-[220px] md:text-left">
        At Starbucks, every sip is a journey into a world of rich, aromatic coffee perfection.
      </p>
      <SketchArrow className="pointer-events-none absolute left-[22%] top-[18%] hidden w-32 md:block" />

      <h2 className="relative z-0 text-center font-display text-[clamp(56px,10vw,132px)] font-extrabold leading-[0.82] tracking-tight">
        UNMATCHED
        <br />
        QUALITY
      </h2>
      <div
        id="cup-anchor-quality"
        className="pointer-events-none absolute left-1/2 top-[54%] h-[min(420px,70vw)] w-[min(300px,64vw)] -translate-x-1/2 -translate-y-1/2"
      />
      <div className="reduce-cup pointer-events-none absolute left-1/2 top-[54%] hidden w-[min(280px,68vw)] -translate-x-1/2 -translate-y-1/2">
        <ProductVisual visual="cup" flavor="mocha" className="h-auto w-full object-contain" />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-[62%] z-10 w-[150%] -translate-x-1/2 -rotate-[8deg]">
        <Ribbon />
      </div>

      <SketchArrow className="pointer-events-none absolute right-[24%] top-[48%] hidden w-32 -scale-x-100 md:block" />
      <p className="relative z-20 mx-auto mt-8 max-w-xs px-6 text-center text-sm font-light leading-relaxed text-white/85 md:absolute md:right-[6%] md:top-[58%] md:mt-0 md:max-w-[250px] md:text-left">
        Starbucks redefines the coffee experience with every cup, blending quality, flavor, and comfort.
      </p>
      <span className="bean left-[8%] top-[18%] h-8 w-12 opacity-80" style={{ ["--r" as string]: "-20deg" }} />
      <span className="bean right-[10%] top-[12%] h-10 w-14 blur-[1px]" style={{ ["--r" as string]: "26deg", animationDelay: "-1.5s" }} />
    </section>
  );
}
