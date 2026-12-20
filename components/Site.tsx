"use client";

import dynamic from "next/dynamic";
import { Branches } from "@/components/Branches";
import { CartDrawer } from "@/components/CartDrawer";
import { ContactBand } from "@/components/ContactBand";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Popular } from "@/components/Popular";
import { Quality } from "@/components/Quality";
import { Ribbon } from "@/components/Ribbon";
import { Providers, useCart } from "@/lib/state";

const ScrollCup = dynamic(() => import("@/components/ScrollCup"), { ssr: false });

export function Site() {
  return (
    <Providers>
      <ScrollProgress />
      <Navbar />
      <main>
        <div id="journey" className="relative">
          <Hero />
          <MenuSection />
          <Quality />
          <ScrollCup />
        </div>
        <Popular />
        <Branches />
        <Ribbon reverse />
        <ContactBand />
        <Footer />
      </main>
      <CartDrawer />
      <Toast />
    </Providers>
  );
}

function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div
      key={toast}
      className="toast-in fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-5 py-3 font-ui text-sm font-semibold text-ink shadow-[0_18px_40px_rgba(0,0,0,0.34)] ring-1 ring-sb/15"
    >
      <span className="h-2 w-2 rounded-full bg-sb-bright" />
      {toast}
    </div>
  );
}
