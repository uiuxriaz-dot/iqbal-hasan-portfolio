"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionPref } from "@/modules/motion/motion-preference";

gsap.registerPlugin(ScrollTrigger);

const TEXT = "IQBAL HASAN";

/** Oversized wordmark whose letters rise in on scroll and lift individually on hover. */
export function FooterWordmark() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || motionPref.get()) return;
    const tween = gsap.from(el.querySelectorAll("[data-wm]"), {
      yPercent: 110,
      duration: 1.3,
      ease: "expo.out",
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: "top 98%" },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="footer-wordmark">
      {[...TEXT].map((c, i) => (
        <span key={i} className="footer-wordmark-clip">
          <span data-wm="" className="footer-wordmark-letter">
            {c === " " ? "\u00a0" : c}
          </span>
        </span>
      ))}
    </div>
  );
}
