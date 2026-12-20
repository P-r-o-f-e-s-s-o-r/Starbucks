"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowIcon, SketchArrow } from "@/components/icons";
import { ParallaxLayer, Tilt3D } from "@/components/MotionPrimitives";

export function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-footer-col]", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 86%", once: true },
      });

      footerRef.current?.querySelectorAll<SVGPathElement>("path[data-draw]").forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 0.95,
          delay: 0.25,
          ease: "power2.out",
          scrollTrigger: { trigger: footerRef.current, start: "top 82%", once: true },
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email.");
      setMessage(null);
      return;
    }
    setError(null);
    setMessage("You’re in. Watch your inbox for the next pour.");
    setEmail("");
  }

  return (
    <footer ref={footerRef} id="subscribe" className="relative overflow-hidden bg-gradient-to-b from-sb to-sb-deep">
      <div className="relative z-10 mx-auto grid max-w-[1100px] items-center gap-12 px-5 py-14 sm:px-6 lg:grid-cols-3 lg:py-16">
        <div data-footer-col>
          <Image
            src="/siren.png"
            alt=""
            width={120}
            height={120}
            className="h-[92px] w-[92px] transition duration-500 hover:scale-105 hover:-rotate-6"
          />
          <p className="mt-5 max-w-[250px] text-sm font-light leading-relaxed text-white/92">
            Beat the heat with a chilled coffee treat — the classic Frappuccino. Coffee, ice, and everything nice — that’s a Starbucks Frappuccino.
          </p>
        </div>

        <div data-footer-col className="relative text-center">
          <p className="mx-auto max-w-[230px] text-sm font-light leading-relaxed">
            A Starbucks icon, brewed for India — rich aromas, coffee and comfort in every cup.
          </p>
          <SketchArrow className="pointer-events-none absolute top-[46%] left-[8%] hidden w-16 -rotate-12 lg:block" />
          <Medallion />
        </div>

        <div data-footer-col>
          <h2 className="font-display text-4xl font-extrabold tracking-wide">SUBSCRIBE</h2>
          <form onSubmit={submit} noValidate className="mt-4 flex max-w-[340px] shadow-[0_12px_26px_rgba(0,0,0,0.2)]">
            <label className="sr-only" htmlFor="subscribe-email">
              Email
            </label>
            <input
              id="subscribe-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="ENTER YOUR EMAIL"
              autoComplete="email"
              aria-invalid={Boolean(error)}
              className="h-11 w-full bg-white px-4 font-ui text-[12px] tracking-[0.12em] text-ink outline-none placeholder:text-ink/45 focus:ring-2 focus:ring-gold/60 focus:ring-inset"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="btn-sheen grid h-11 w-11 shrink-0 place-items-center bg-[#10241f] text-white transition hover:bg-black active:scale-95"
            >
              <ArrowIcon />
            </button>
          </form>
          {error && <p className="rise mt-2 text-sm text-gold">{error}</p>}
          {message && <p className="rise mt-2 text-sm">{message}</p>}
          <p className="mt-4 max-w-[280px] text-sm font-light leading-relaxed text-white/92">
            Join the club! Subscribe to our newsletter for exclusive updates and offers!
          </p>
        </div>
      </div>

      <ParallaxLayer
        speed={40}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-[34%] text-center select-none"
      >
        <p aria-hidden className="font-display text-[22vw] leading-none font-extrabold tracking-[-0.04em] text-black/22">
          CONTACT
        </p>
      </ParallaxLayer>
    </footer>
  );
}

function Medallion() {
  return (
    <div className="mx-auto mt-3 flex justify-center">
      <Tilt3D maxTilt={18} glare={false} className="rounded-full">
        <div className="coin-float relative rounded-full">
          <Image
            src="/medallion.png"
            alt="Starbucks Coffee medallion"
            width={401}
            height={440}
            className="h-40 w-40 object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.42)] transition duration-300 hover:scale-105 sm:h-44 sm:w-44"
          />
        </div>
      </Tilt3D>
    </div>
  );
}
