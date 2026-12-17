"use client";

import { POPULAR, inr } from "@/lib/data";
import { useCart } from "@/lib/state";
import { ProductVisual } from "@/components/visuals";

export function Popular() {
  const { add } = useCart();
  return (
    <section id="popular" className="relative mx-auto max-w-[1100px] px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto flex w-fit items-stretch">
        <div className="rounded-l-xl bg-white px-10 py-3 font-ui text-xl font-extrabold tracking-[0.22em] text-sb md:text-2xl">POPULAR</div>
        <div className="w-8 bg-sb [clip-path:polygon(0_0,100%_50%,0_100%)]" />
      </div>

      <div className="mt-14 grid items-end gap-10 md:grid-cols-3 md:gap-6">
        {POPULAR.map((item, index) => (
          <article key={item.id} className="flex flex-col items-center">
            {index === 0 ? (
              <>
                <div className="relative grid h-64 w-64 place-items-center rounded-full bg-sb">
                  <ProductVisual visual="cup" flavor={item.flavor} className="h-72 w-56 object-contain" />
                </div>
                <div className="z-10 -mt-4 rounded-md bg-sb px-6 py-2 font-ui text-sm font-extrabold tracking-[0.16em]">{item.name.toUpperCase()}</div>
                <p className="mt-3 font-display text-2xl font-bold">{inr(item.price)}</p>
              </>
            ) : (
              <div className="flex w-full max-w-[280px] flex-col items-center">
                <ProductVisual visual="cup" flavor={item.flavor} className="-mb-10 h-56 w-44 object-contain" />
                <div className="w-full rounded-t-[28px] bg-white px-4 pb-5 pt-12 text-center text-ink">
                  <div className="rounded-md bg-sb py-2 font-ui text-sm font-extrabold tracking-[0.14em] text-white">{item.name.toUpperCase()}</div>
                  <p className="mt-3 font-display text-2xl font-bold">{inr(item.price)}</p>
                  <button
                    type="button"
                    className="mt-3 font-ui text-xs font-extrabold tracking-[0.16em] text-sb"
                    onClick={() => add({ name: item.name, price: item.price })}
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            )}
            {index === 0 && (
              <button
                type="button"
                className="mt-3 font-ui text-xs font-extrabold tracking-[0.16em] text-white"
                onClick={() => add({ name: item.name, price: item.price })}
              >
                ADD TO CART
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
