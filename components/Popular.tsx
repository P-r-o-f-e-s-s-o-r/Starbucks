"use client";

import { IcedCup } from "@/components/IcedCup";
import { POPULAR, inr } from "@/lib/data";
import { useCart } from "@/lib/state";

export function Popular() {
  const { add } = useCart();
  const [lead, ...rest] = POPULAR;

  return (
    <section id="popular" className="relative mx-auto max-w-[1100px] px-4 pt-4 pb-16 sm:px-6 lg:pb-24">
      <div className="mx-auto flex w-fit items-stretch">
        <div className="bg-white px-8 py-2.5 font-display text-xl font-extrabold tracking-[0.28em] text-sb sm:px-12 sm:text-2xl">POPULAR</div>
        <div className="w-8 bg-sb [clip-path:polygon(0_0,100%_50%,0_100%)] sm:w-10" />
      </div>

      <div className="mt-16 grid items-end gap-14 sm:grid-cols-3 sm:gap-6">
        <article className="flex flex-col items-center">
          <button type="button" className="flex flex-col items-center" onClick={() => add({ name: lead.name, price: lead.price })} aria-label={`Add ${lead.name}`}>
            <div className="relative grid h-52 w-52 place-items-end sm:h-56 sm:w-56">
              <div className="absolute inset-x-2 bottom-0 h-44 rounded-full bg-sb sm:h-48" />
              <IcedCup className="relative z-10 h-64 w-auto sm:h-72" />
            </div>
            <span className="relative z-10 -mt-2 bg-sb px-6 py-2 font-ui text-sm font-extrabold tracking-[0.16em]">{lead.name.toUpperCase()}</span>
            <span className="mt-3 font-display text-2xl font-extrabold">{inr(lead.price)}</span>
          </button>
        </article>

        {rest.map((item) => (
          <article key={item.id} className="mx-auto flex w-full max-w-[280px] flex-col items-center">
            <IcedCup className="relative z-10 -mb-14 h-52 w-auto" />
            <div className="w-full rounded-[28px] bg-white px-4 pt-16 pb-5 text-center text-ink">
              <div className="rounded-md bg-sb py-2 font-ui text-sm font-extrabold tracking-[0.14em] text-white">{item.name.toUpperCase()}</div>
              <p className="mt-3 font-display text-[28px] font-extrabold leading-none">{inr(item.price)}</p>
              <button
                type="button"
                className="mt-3 font-ui text-[11px] font-extrabold tracking-[0.16em] text-sb"
                onClick={() => add({ name: item.name, price: item.price })}
              >
                ADD TO CART
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
