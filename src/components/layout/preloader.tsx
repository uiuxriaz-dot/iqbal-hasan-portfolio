"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motionPref } from "@/components/motion/motion-preference";
import { revealNow } from "@/components/motion/phase";
import { scroller } from "@/components/motion/smooth-scroll";
import { Mark } from "./logo";

/** First-visit intro: the Riaz mark draws in, a counter runs, then the curtain lifts. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    motionPref.init();
    const rm = motionPref.get();
    const o = { v: 0 };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const el = root.current!;
    gsap.from(el.querySelectorAll("[data-pl]"), { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06, delay: 0.1 });
    gsap.from(el.querySelector("[data-mark]"), { scale: 0.4, rotate: -30, opacity: 0, duration: 1.1, ease: "back.out(1.7)" });
    const run = () => {
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      tl.to(el.querySelectorAll("[data-pl]"), { yPercent: -110, duration: rm ? 0.01 : 0.6, ease: "power3.in", stagger: 0.03 })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: rm ? 0.01 : 1.1, ease: "expo.inOut" }, "-=.2");
      timer = setTimeout(() => {
        scroller.start();
        revealNow();
      }, rm ? 0 : 700);
    };
    const tween = gsap.to(o, {
      v: 100,
      duration: rm ? 0.3 : 2,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.floor(o.v)).padStart(2, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${o.v / 100})`;
      },
      onComplete: () => (document.readyState === "complete" ? run() : window.addEventListener("load", run, { once: true })),
    });
    return () => {
      tween.kill();
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} id="pre" role="status" aria-label="Loading" className="fixed inset-0 z-[300] flex flex-col justify-between bg-ink-950 p-6 text-ondark [clip-path:inset(0_0_0_0)] lg:p-10">
      <div className="flex justify-between text-xs font-semibold uppercase tracking-[.2em] text-ondark-muted">
        <span className="overflow-hidden"><span data-pl="" className="block">Iqbal Hasan</span></span>
        <span className="overflow-hidden"><span data-pl="" className="block">UI/UX Designer · Dhaka</span></span>
      </div>
      <div className="flex flex-col items-center gap-6">
        <span data-mark="" className="block size-20 lg:size-24"><Mark className="size-full" /></span>
        <span className="overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-pl="" src="/img/wordmark-dark.svg" alt="Riaz" width={80} height={47} className="block h-[clamp(90px,13vw,190px)] w-auto" />
        </span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <span className="relative h-px flex-1 bg-white/10"><span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-accent" /></span>
        <span className="overflow-hidden font-display text-5xl leading-none text-accent lg:text-7xl"><span data-pl="" className="block" ref={num}>00</span></span>
      </div>
    </div>
  );
}
