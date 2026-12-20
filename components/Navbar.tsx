"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CartIcon, UserIcon } from "@/components/icons";
import { useCart } from "@/lib/state";

const LINKS = [
  { href: "#top", id: "top", label: "Home" },
  { href: "#menu", id: "menu", label: "Menu" },
  { href: "#popular", id: "popular", label: "Rewards" },
  { href: "#subscribe", id: "subscribe", label: "Gift Cards" },
];

export function Navbar() {
  const { count, setOpen } = useCart();
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count > 0) setBumpKey((k) => k + 1);
  }, [count]);

  useEffect(() => {
    const nodes = LINKS.map((link) => document.getElementById(link.id)).filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink/82 shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          : "bg-ink"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
        <a href="#top" className="shrink-0 rounded-full transition duration-300 hover:scale-105 hover:-rotate-6 active:scale-95" aria-label="Starbucks home">
          <Image src="/siren.png" alt="Starbucks" width={56} height={56} priority className="h-12 w-12 md:h-14 md:w-14" />
        </a>

        <nav className="hidden items-center rounded-full bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] md:flex" aria-label="Primary">
          {LINKS.map((link) => {
            const current = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`rounded-full px-5 py-2 font-ui text-[13px] font-semibold tracking-wide transition-all duration-300 active:scale-95 lg:px-6 ${
                  current ? "bg-sb text-white shadow-[0_6px_16px_rgba(0,122,77,0.35)]" : "text-ink hover:bg-mist"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition active:scale-95 md:hidden"
            aria-expanded={menuOpen}
            aria-label="Open menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="flex w-4 flex-col gap-1">
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
            </span>
          </button>

          <div className="relative">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full text-white transition duration-200 hover:scale-105 hover:bg-white/10 active:scale-95"
              aria-expanded={accountOpen}
              aria-label="Rewards account"
              onClick={() => setAccountOpen((value) => !value)}
            >
              <UserIcon />
            </button>
            {accountOpen && (
              <div className="dropdown-in absolute right-0 top-14 z-50 w-64 rounded-2xl bg-white p-4 text-ink shadow-2xl">
                <p className="font-ui text-sm font-extrabold">Starbucks Rewards</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">Earn Stars on every cup. Join from the counter or the app.</p>
                <a href="#popular" className="btn-sheen mt-3 inline-flex rounded-full bg-sb px-4 py-2 font-ui text-xs font-bold tracking-wide text-white transition hover:bg-sb-deep" onClick={() => setAccountOpen(false)}>
                  Explore Rewards
                </a>
              </div>
            )}
          </div>

          <button
            key={bumpKey}
            type="button"
            className={`relative grid h-11 w-11 place-items-center rounded-full bg-sb text-white shadow-[0_8px_18px_rgba(0,122,77,0.35)] transition duration-200 hover:scale-105 hover:bg-sb-bright active:scale-95 ${
              bumpKey > 0 ? "cart-bump" : ""
            }`}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            onClick={() => setOpen(true)}
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 font-ui text-[11px] font-extrabold text-ink shadow-md">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="dropdown-in border-t border-white/10 px-4 py-3 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1 rounded-3xl bg-white p-2 text-ink shadow-xl">
            {LINKS.map((link) => (
              <a key={link.id} href={link.href} className="rounded-full px-4 py-3 font-ui text-sm font-semibold transition hover:bg-mist" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
