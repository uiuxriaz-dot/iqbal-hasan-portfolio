"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionPref } from "./motion-preference";

gsap.registerPlugin(ScrollTrigger);

export interface FillSegment {
  text: string;
  /** Hand-drawn underline under this phrase. */
  underline?: boolean;
}

/** Statement text whose words "fill in" as you scroll (stays fully readable with reduced motion). */
export function ScrollFillText({ segments, className }: { segments: FillSegment[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionPref.get()) return;
    const tween = gsap.fromTo(
      el.querySelectorAll("[data-fw]"),
      { opacity: 0.28 },
      { opacity: 1, ease: "none", stagger: 0.15, scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: true } }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {segments.map((seg, i) => {
        const words = seg.text.split(" ").filter(Boolean).map((w, j) => (
          <span key={j} data-fw="" className="inline-block">
            {w}
            {"\u00a0"}
          </span>
        ));
        return seg.underline ? (
          <em key={i} className="signature-underline not-italic">
            {words}
            <svg viewBox="0 0 440 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 12C115 5 268 5 382 10c17 1 31 5 48 3" />
            </svg>
          </em>
        ) : (
          <span key={i}>{words}</span>
        );
      })}
    </p>
  );
}
