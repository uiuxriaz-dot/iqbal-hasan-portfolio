"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Heading } from "@/shared/components/heading";
import { Section } from "@/shared/components/section";
import { Tag } from "@/shared/components/tag";
import { motionPref } from "@/modules/motion/motion-preference";
import { scroller } from "@/modules/motion/smooth-scroll";

const rowA = ["Product strategy", "UI/UX design", "Design systems", "Dashboards", "Mobile apps", "Landing pages", "Brand identity", "Prototypes"];
const rowB = ["User flows", "Wireframes", "Visual design", "Accessibility", "Responsive layouts", "Webflow & Framer", "Figma handoff", "Micro-interactions"];

/** Two keyword reels that run in opposite directions and surge with scroll velocity. */
export function ReelSection() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ta = gsap.to(a.current, { xPercent: -50, duration: 48, ease: "none", repeat: -1 });
    const tb = gsap.fromTo(b.current, { xPercent: -50 }, { xPercent: 0, duration: 56, ease: "none", repeat: -1 });
    let skew = 0;
    const tick = () => {
      const off = motionPref.get();
      const v = scroller.velocity;
      const speed = off ? 0.0001 : 1 + Math.abs(v) * 0.6;
      ta.timeScale(speed);
      tb.timeScale(speed);
      skew += ((off ? 0 : gsap.utils.clamp(-7, 7, -v * 0.12)) - skew) * 0.12;
      gsap.set([a.current, b.current], { skewX: skew });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ta.kill();
      tb.kill();
    };
  }, []);

  const row = (items: string[], ref: React.RefObject<HTMLDivElement>) => (
    <div className="reel-row" aria-hidden="true">
      <div ref={ref} className="reel-track">
        {[0, 1].map((n) => (
          <ul key={n} className="reel-set">
            {items.map((t) => (
              <li key={t} className="reel-chip">
                {t}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );

  return (
    <Section pal="dark" aria-labelledby="reel" className="reel-section overflow-hidden px-0">
      <div className="px-[clamp(20px,7vw,132px)]">
        <Tag>More of what I design</Tag>
        <Heading id="reel" lines={["Different problems.", { text: "One design partner.", className: "text-accent" }]} />
        <p className="sr-only">
          {rowA.join(", ")}, {rowB.join(", ")}.
        </p>
      </div>
      <div className="mt-[clamp(40px,5vw,80px)] grid gap-4">
        {row(rowA, a)}
        {row(rowB, b)}
      </div>
    </Section>
  );
}
