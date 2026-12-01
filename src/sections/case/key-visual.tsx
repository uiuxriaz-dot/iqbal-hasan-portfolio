"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionPref } from "@/components/motion/motion-preference";

gsap.registerPlugin(ScrollTrigger);

/** Case-study key visual inside the dark hero: rises in, tilts back as you scroll past. */
export function KeyVisual({ src, alt }: { src: string; alt: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (motionPref.get() || !wrap.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(wrap.current, { rotationX: 14, scale: 0.92, transformPerspective: 1400, transformOrigin: "50% 0%" }, { rotationX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top 95%", end: "top 30%", scrub: true } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} data-cursor="Look" className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-950 p-3 shadow-[0_60px_140px_-40px_rgba(52,210,123,.35)] lg:p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="block h-auto w-full rounded-[20px]" fetchPriority="high" />
    </div>
  );
}
