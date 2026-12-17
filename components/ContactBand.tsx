"use client";

import { FormEvent, useState } from "react";
import { ArrowIcon } from "@/components/icons";

export function ContactBand() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sentName, setSentName] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);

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
    <section id="contact" className="mx-auto grid max-w-[1100px] items-stretch gap-8 px-4 py-16 md:grid-cols-2 md:px-6 md:py-20">
      <form noValidate onSubmit={submit} className="relative rounded-[28px] bg-white px-7 pb-16 pt-7 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
        <h2 className="font-ui text-2xl font-extrabold tracking-[0.12em] text-sb">CONTACT</h2>
        <label className="mt-6 block font-ui text-xs font-bold tracking-[0.18em] text-sb" htmlFor="contact-name">
          NAME
        </label>
        <input
          id="contact-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="ENTER YOUR NAME"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          className="mt-2 w-full border-b border-sb/40 bg-transparent py-2 font-ui text-sm tracking-[0.14em] text-ink outline-none placeholder:text-ink/35"
        />
        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        <label className="mt-5 block font-ui text-xs font-bold tracking-[0.18em] text-sb" htmlFor="contact-email">
          EMAIL
        </label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="ENTER YOUR EMAIL"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          className="mt-2 w-full border-b border-sb/40 bg-transparent py-2 font-ui text-sm tracking-[0.14em] text-ink outline-none placeholder:text-ink/35"
        />
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        <button type="submit" className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-sb-deep px-10 py-3 font-ui text-sm font-extrabold tracking-[0.16em] text-white">
          SUBMIT
        </button>
      </form>

      <div key={burst} className={`relative flex items-center overflow-hidden rounded-[28px] bg-sb px-8 py-10 ${burst ? "thanks-pop" : ""}`} aria-live="polite">
        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-wide md:text-5xl">THANK YOU!</h2>
          <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-white/90 md:text-base">
            {sentName ? `Thanks, ${sentName}. Hang tight — we’re coming your way soon!` : "Hang tight! We’re coming your way soon!"}
          </p>
        </div>
        <a href="#top" aria-label="Back to top" className="absolute right-5 top-1/2 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white text-sb shadow-lg">
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
