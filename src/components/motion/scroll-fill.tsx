"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionPref } from "./motion-preference";

gsap.registerPlugin(ScrollTrigger);

type Part = { text: string; accent?: boolean };

/** Statement whose words fill in, one by one, as you scroll. Fully readable with reduced motion. */
export function ScrollFill({ parts, className, dark }: { parts: Part[]; className?: string; dark?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionPref.get()) return;
    const tween = gsap.fromTo(
      el.querySelectorAll("[data-fw]"),
      { opacity: 0.22 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {parts.map((p, i) =>
        p.text.split(/(\s+)/).map((w, j) =>
          /^\s+$/.test(w) || !w ? (
            w
          ) : (
            <span key={`${i}-${j}`} data-fw="" className={p.accent ? (dark ? "text-accent" : "text-accent-600") : dark ? "text-ondark" : "text-heading"}>
              {w}
            </span>
          ),
        ),
      )}
    </p>
  );
}
