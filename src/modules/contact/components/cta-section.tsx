"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/modules/site/config";
import { ArrowUpRight } from "@/shared/components/icons";
import { Heading } from "@/shared/components/heading";
import { Section } from "@/shared/components/section";
import { Tag } from "@/shared/components/tag";
import { WhatsAppLink } from "@/shared/components/whatsapp-link";
import { Button } from "@/shared/ui/button";
import { TransitionLink } from "@/modules/shell/transition-link";
import { motionPref } from "@/modules/motion/motion-preference";
import { pointer } from "@/modules/scene/state";

gsap.registerPlugin(ScrollTrigger);

/** Floating project screens around the call-to-action (position, depth, tilt). */
const floaters = [
  { src: "/projects/oxton.webp", cls: "left-[3%] top-[12%] w-[clamp(150px,17vw,300px)]", depth: 46, rot: -7 },
  { src: "/projects/tandem.webp", cls: "left-[11%] bottom-[7%] w-[clamp(130px,13vw,230px)]", depth: 28, rot: 5 },
  { src: "/projects/play-tennis.webp", cls: "right-[3%] top-[9%] w-[clamp(150px,16vw,280px)]", depth: 38, rot: 6 },
  { src: "/projects/plant-zone.webp", cls: "right-[10%] bottom-[8%] w-[clamp(130px,14vw,250px)]", depth: 54, rot: -5 },
] as const;

/** Centered closing call-to-action with project screens that float, tilt with the cursor and drift on scroll. */
export function CtaSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || motionPref.get()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((f) => {
        const d = Number(f.dataset.depth);
        gsap.fromTo(f, { yPercent: d * 0.5 }, { yPercent: -d * 0.5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, el);
    const tick = () => {
      if (motionPref.get()) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.querySelectorAll<HTMLElement>("[data-tilt-in]").forEach((n) => {
        const d = Number(n.dataset.depth);
        gsap.set(n, { x: pointer.sx * d * -0.6, y: pointer.sy * d * 0.6, rotateY: pointer.sx * 8, rotateX: pointer.sy * -8, transformPerspective: 800 });
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, []);

  return (
    <Section ref={root} pal="dark" aria-labelledby="ct" className="cta-section">
      <div aria-hidden="true" className="cta-floaters">
        {floaters.map((f, i) => (
          <div key={f.src} data-float="" data-depth={f.depth} className={`absolute ${f.cls}`}>
            <div data-tilt-in="" data-depth={f.depth} className="cta-float" style={{ rotate: `${f.rot}deg`, animationDelay: `${-i * 1.7}s` }}>
              <img src={f.src} alt="" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
      <div className="cta-copy">
        <Tag>Let’s work together</Tag>
        <Heading id="ct" lines={["Ready to discuss", { text: "your project?", className: "text-accent" }]} className="text-[clamp(44px,8vw,128px)]" />
        <div data-reveal="" className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild data-mag="">
            <TransitionLink href="/contact">
              Start a project <ArrowUpRight />
            </TransitionLink>
          </Button>
          <Button asChild variant="ghostInverse" data-mag="">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </Button>
          <WhatsAppLink />
        </div>
      </div>
    </Section>
  );
}
