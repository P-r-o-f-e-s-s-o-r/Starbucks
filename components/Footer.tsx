"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { ArrowIcon, SketchArrow } from "@/components/icons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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
    <footer id="subscribe" className="relative overflow-hidden bg-sb">
      <div className="relative z-10 mx-auto grid max-w-[1100px] items-center gap-12 px-5 py-14 sm:px-6 lg:grid-cols-3 lg:py-16">
        <div>
          <Image src="/siren.png" alt="" width={120} height={120} className="h-[92px] w-[92px]" />
          <p className="mt-5 max-w-[250px] text-sm font-light leading-relaxed text-white/92">
            Brew the heat with a chilled coffee. Roast — the classic Frappuccino. Coffee ice, and everything nice that’s a Starbucks Frappuccino.
          </p>
        </div>

        <div className="relative text-center">
          <p className="mx-auto max-w-[230px] text-sm font-light leading-relaxed">
            A Starbucks icon, brewed for India — rich aromas, coffee and comfort in every cup.
          </p>
          <SketchArrow className="pointer-events-none absolute top-[46%] left-[8%] hidden w-16 -rotate-12 lg:block" />
          <Medallion />
        </div>

        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-wide">SUBSCRIBE</h2>
          <form onSubmit={submit} noValidate className="mt-4 flex max-w-[340px]">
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
              className="h-11 w-full bg-white px-4 font-ui text-[12px] tracking-[0.12em] text-ink outline-none placeholder:text-ink/45"
            />
            <button type="submit" aria-label="Subscribe" className="grid h-11 w-11 shrink-0 place-items-center bg-[#10241f] text-white">
              <ArrowIcon />
            </button>
          </form>
          {error && <p className="mt-2 text-sm text-gold">{error}</p>}
          {message && <p className="mt-2 text-sm">{message}</p>}
          <p className="mt-4 max-w-[280px] text-sm font-light leading-relaxed text-white/92">
            Join the club! Subscribe to our newsletter for exclusive updates and offers!
          </p>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 translate-y-[34%] text-center font-display text-[22vw] leading-none font-extrabold tracking-[-0.04em] text-black/25 select-none"
      >
        CONTACT
      </p>
    </footer>
  );
}

function Medallion() {
  return (
    <div className="mx-auto mt-4 h-40 w-40 [perspective:700px]">
      <div className="relative h-full w-full [transform:rotateX(16deg)]">
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,#ffffff,#8d8d8d,#f4f4f4,#5e5e5e,#ececec,#b0b0b0,#ffffff)] shadow-[0_14px_28px_rgba(0,0,0,0.28)]" />
        <div className="absolute inset-[6px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff,#d7d7d7_46%,#8a8a8a_78%,#f3f3f3)]" />
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
          <defs>
            <path id="coin-ring" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" />
          </defs>
          <text fill="#2a2a2a" fontSize="11" letterSpacing="2.4" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
            <textPath href="#coin-ring">STARBUCKS COFFEE · STARBUCKS COFFEE · </textPath>
          </text>
        </svg>
        <Image
          src="/siren.png"
          alt=""
          width={90}
          height={90}
          className="absolute top-1/2 left-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover [filter:grayscale(1)_contrast(1.4)_brightness(1.15)]"
        />
      </div>
    </div>
  );
}
