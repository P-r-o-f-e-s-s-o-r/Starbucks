"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/icons";
import { Tilt3D } from "@/components/MotionPrimitives";

export function ContactBand() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sentName, setSentName] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-contact-left]", {
        x: -36,
        opacity: 0,
        rotateY: 8,
        transformPerspective: 950,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      });
      gsap.from("[data-contact-right]", {
        x: 36,
        opacity: 0,
        rotateY: -8,
        transformPerspective: 950,
        duration: 0.8,
        delay: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: { name?: string; email?: string } = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSentName(name.trim());
    setBurst((value) => value + 1);
    setName("");
    setEmail("");
  }

  return (
    <section ref={sectionRef} id="contact" className="mx-auto grid max-w-[1060px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
      <div data-contact-left>
        <form noValidate onSubmit={submit} className="relative rounded-[28px] bg-white px-7 pt-7 pb-12 text-ink shadow-[0_18px_42px_rgba(0,0,0,0.22)] transition-shadow duration-300 hover:shadow-[0_24px_54px_rgba(0,0,0,0.3)] sm:px-9">
          <h2 className="font-ui text-[22px] font-extrabold tracking-[0.12em] text-sb sm:text-[26px]">CONTACT</h2>
          <label className="mt-5 block font-ui text-[11px] font-bold tracking-[0.16em] text-sb" htmlFor="contact-name">
            NAME
          </label>
          <input
            id="contact-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="ENTER YOUR NAME..."
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 h-11 w-full rounded-md border border-sb/60 bg-white px-3.5 font-ui text-[12px] tracking-[0.1em] text-ink outline-none transition duration-200 placeholder:text-ink/35 focus:border-sb focus:shadow-[0_0_0_4px_rgba(0,122,77,0.14)]"
          />
          {errors.name && <p className="rise mt-1 text-xs text-red-600">{errors.name}</p>}
          <label className="mt-4 block font-ui text-[11px] font-bold tracking-[0.16em] text-sb" htmlFor="contact-email">
            EMAIL
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ENTER YOUR EMAIL..."
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 h-11 w-full rounded-md border border-sb/60 bg-white px-3.5 font-ui text-[12px] tracking-[0.1em] text-ink outline-none transition duration-200 placeholder:text-ink/35 focus:border-sb focus:shadow-[0_0_0_4px_rgba(0,122,77,0.14)]"
          />
          {errors.email && <p className="rise mt-1 text-xs text-red-600">{errors.email}</p>}
          <button
            type="submit"
            className="btn-sheen absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-sb px-10 py-2.5 font-ui text-[12px] font-extrabold tracking-[0.16em] text-white shadow-[0_8px_20px_rgba(0,0,0,0.22)] transition duration-200 hover:scale-105 hover:bg-sb-deep active:scale-95"
          >
            SUBMIT
          </button>
        </form>
      </div>

      <div data-contact-right>
        <Tilt3D maxTilt={7} className="rounded-[28px]">
          <div
            key={burst}
            className={`relative flex min-h-[210px] flex-col justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-sb-bright via-sb to-sb-deep px-8 py-10 shadow-[0_18px_42px_rgba(0,0,0,0.22)] sm:px-10 ${
              burst ? "thanks-pop" : ""
            }`}
            aria-live="polite"
          >
            <h2 className="font-display text-3xl font-extrabold tracking-wide text-white sm:text-[42px]">THANK YOU!</h2>
            <p className="mt-2.5 max-w-xs text-sm font-normal leading-relaxed text-white/92 sm:text-[15px]">
              {sentName ? `Thanks, ${sentName}. Hang tight — we’re coming your way soon!` : "Hang tight! We’re coming your way soon!"}
            </p>
            <a
              href="#top"
              aria-label="Back to top"
              className="group absolute right-5 bottom-5 grid h-12 w-12 place-items-center rounded-full bg-white text-sb shadow-lg transition duration-300 hover:scale-110 active:scale-95"
            >
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
