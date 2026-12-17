"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { ArrowIcon } from "@/components/icons";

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
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 px-5 py-14 md:grid-cols-3 md:px-6 md:py-16">
        <div>
          <Image src="/siren.png" alt="" width={120} height={120} className="h-24 w-24" />
          <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-white/90">
            Brew the heat with a chilled coffee. Roast — the classic Frappuccino. Coffee ice, and everything nice that’s a Starbucks Frappuccino.
          </p>
        </div>

        <div className="text-center">
          <p className="mx-auto max-w-[240px] text-sm font-light leading-relaxed">
            A Starbucks icon, brewed for India — rich aromas, coffee and comfort in every cup.
          </p>
          <Medallion />
        </div>

        <div>
          <h2 className="font-display text-4xl font-extrabold tracking-wide">SUBSCRIBE</h2>
          <form onSubmit={submit} noValidate className="mt-4 flex items-center gap-2 border-b border-white/80">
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
              className="w-full bg-transparent py-2 font-ui text-sm tracking-[0.14em] text-white outline-none placeholder:text-white/75"
            />
            <button type="submit" aria-label="Subscribe" className="grid h-9 w-9 shrink-0 place-items-center text-white">
              <ArrowIcon />
            </button>
          </form>
          {error && <p className="mt-2 text-sm text-gold">{error}</p>}
          {message && <p className="mt-2 text-sm">{message}</p>}
          <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-white/90">
            Join the club! Subscribe to our newsletter for exclusive updates and offers!
          </p>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none -mb-[0.18em] select-none text-center font-display text-[20vw] font-extrabold leading-none tracking-tight text-white/25">
        CONTACT
      </p>
    </footer>
  );
}

function Medallion() {
  return (
    <div className="mx-auto mt-5 h-44 w-44 [perspective:700px]">
      <div className="relative h-full w-full [transform:rotateX(14deg)]">
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_20deg,#ffffff,#9a9a9a,#f5f5f5,#6f6f6f,#ececec,#b5b5b5,#ffffff)] shadow-[0_12px_30px_rgba(0,0,0,0.28)]" />
        <div className="absolute inset-[7px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff,#d5d5d5_42%,#8f8f8f_78%,#efefef)]" />
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
          <defs>
            <path id="coin-ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
          </defs>
          <text fill="#2f2f2f" fontSize="11" letterSpacing="2.5" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
            <textPath href="#coin-ring">STARBUCKS COFFEE · STARBUCKS COFFEE · </textPath>
          </text>
        </svg>
        <Image
          src="/siren.png"
          alt=""
          width={90}
          height={90}
          className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover [filter:grayscale(1)_contrast(1.35)_brightness(1.2)]"
        />
        <svg viewBox="0 0 40 80" className="absolute -left-6 top-6 h-16 w-8" aria-hidden>
          <path d="M30 8 C 10 20, 28 36, 8 70" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
