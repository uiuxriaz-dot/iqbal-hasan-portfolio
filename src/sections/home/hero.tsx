"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { HeroScene } from "@/components/three/hero-scene";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/ui/icons";
import { TransitionLink } from "@/components/layout/transition-link";
import { whenRevealed } from "@/components/motion/phase";
import { motionPref } from "@/components/motion/motion-preference";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

const chars = (w: string) =>
  w.split("").map((c, i) => (
    <span key={i} className="inline-block overflow-hidden align-top">
      <span data-ch="" className="inline-block">
        {c}
      </span>
    </span>
  ));

/** Figma "Hero" (Home): giant name, portrait on a live particle globe, proof and latest work. */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = (s: string) => el.querySelectorAll<HTMLElement>(s);
    gsap.set(q("[data-ch]"), { yPercent: 110 });
    gsap.set(q("[data-hf]"), { opacity: 0, y: 30 });
    gsap.set(q("[data-portrait]"), { opacity: 0, yPercent: 8, scale: 1.06 });
    const ctx = gsap.context(() => {}, el);
    const cancel = whenRevealed(() => {
      ctx.add(() => {
        const rm = motionPref.get();
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(q("[data-portrait]"), { opacity: 1, yPercent: 0, scale: 1, duration: rm ? 0.01 : 1.8 }, 0)
          .to(q("[data-ch]"), { yPercent: 0, duration: rm ? 0.01 : 1.4, stagger: 0.05 }, 0.1)
          .to(q("[data-hf]"), { opacity: 1, y: 0, duration: rm ? 0.01 : 1.2, stagger: 0.08 }, 0.5);
        if (rm) return;
        // Scroll: names drift apart, portrait sinks slower than the page.
        const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
        gsap.to(q("[data-n1]"), { xPercent: -14, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-n2]"), { xPercent: 14, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-portrait]"), { yPercent: 14, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-orbit]"), { scale: 1.25, opacity: 0, ease: "none", scrollTrigger: st });
      });
    });
    // Mouse parallax on depth layers.
    const move = (e: PointerEvent) => {
      if (motionPref.get()) return;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      q("[data-depth]").forEach((l) => {
        const d = Number(l.dataset.depth);
        gsap.to(l, { x: x * d, y: y * d, duration: 1.2, ease: "power3.out" });
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      cancel();
      ctx.revert();
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section ref={root} data-nav="dark" aria-label="Introduction" className="relative isolate overflow-hidden bg-[radial-gradient(120%_90%_at_50%_45%,#0b3420_0%,#082417_45%,#04120b_100%)] text-ondark">
      {/* glow + orbit rings */}
      <div className="pointer-events-none absolute left-1/2 top-[52%] -z-10 aspect-square w-[min(1160px,150vw)] -translate-x-1/2 -translate-y-1/2">
       <div data-orbit="" className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hero-glow.svg" alt="" className="absolute inset-0 size-full opacity-60" />
        <div className="absolute inset-[23%] animate-spin-slow rounded-full border border-mint-200/40" />
        <div className="absolute inset-[27%] animate-spin-slower rounded-full border border-dashed border-mint-200/25" />
        <span className="absolute left-1/2 top-[23%] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_20px_4px_rgba(52,210,123,.7)]" />
       </div>
      </div>
      <HeroScene className="pointer-events-none absolute inset-0 -z-10 size-full opacity-90" />
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <div className="wrap relative flex min-h-[100svh] flex-col pb-10 pt-28 lg:block lg:h-[min(100svh,980px)] lg:min-h-[860px] lg:pb-0 lg:pt-0">
        {/* availability */}
        <div data-hf="" className="relative z-20 lg:absolute lg:left-20 lg:top-[118px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-line-dark bg-glass px-3.5 py-1.5 text-xs font-medium text-ondark backdrop-blur">
            <span className="size-2 animate-pulse rounded-full bg-accent" /> Available for new projects · Jan 2027
          </span>
        </div>

        {/* name */}
        <h1 className="relative mt-6 lg:static font-display uppercase leading-[0.82] tracking-[0.005em] lg:mt-0">
          <span className="sr-only">Iqbal Hasan, UI/UX designer</span>
          <span aria-hidden="true" data-n1="" className="relative z-0 block text-[clamp(96px,18vw,260px)] text-ondark lg:absolute lg:left-20 lg:top-[160px]">
            {chars("IQBAL")}
          </span>
          <span aria-hidden="true" data-n2="" className="z-20 mt-1 block lg:mt-0 text-right text-[clamp(90px,16.4vw,236px)] text-ondark lg:absolute lg:bottom-[90px] lg:right-20 lg:[text-shadow:0_20px_60px_rgba(4,18,11,.6)]">
            {chars("HASAN")}
          </span>
        </h1>

        {/* portrait */}
        <div className="pointer-events-none relative z-10 mx-auto -mt-6 w-[min(100%,560px)] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:w-[min(64vw,900px)] lg:-translate-x-1/2">
         <div data-depth="-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-portrait="" src="/img/hero-portrait.webp" alt="Iqbal Hasan" width={1429} height={1101} className="block h-auto w-full [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]" fetchPriority="high" />
         </div>
        </div>

        {/* proof */}
        <div data-hf="" className="relative z-20 mt-8 flex items-start gap-4 lg:absolute lg:right-20 lg:top-[118px] lg:mt-0 lg:border-l lg:border-line-dark lg:pl-6">
          <div>
            <p className="text-[clamp(40px,4vw,56px)] font-semibold leading-none tracking-[-0.04em]">
              <span data-count="150" data-sfx="+">150+</span>
            </p>
            <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-ondark-muted">Screens, flows and products shipped for startups and growing teams.</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-ondark-muted">
              <Stars /> 4.9/5 client rating
            </div>
          </div>
        </div>

        {/* latest work */}
        <TransitionLink
          href="/work/tandem"
          data-hf=""
          data-cursor="View"
          className="group relative z-30 mt-6 block w-full max-w-[300px] self-end rounded-2xl border border-white/15 bg-white p-2 text-heading shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] transition-transform duration-500 hover:-rotate-2 hover:scale-[1.03] lg:absolute lg:right-20 lg:top-[44%] lg:mt-0 lg:w-[260px]"
        >
          <div className="overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/hero-shot.webp" alt="Tandem team workspace" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div className="flex items-center justify-between px-2 py-2.5">
            <span className="t-overline text-[10px] text-accent-600">Latest work</span>
            <ArrowUpRight className="size-4 text-accent-600 transition-transform duration-500 group-hover:rotate-45" />
          </div>
        </TransitionLink>

        {/* intro + actions */}
        <div className="relative z-20 mt-8 flex flex-col gap-8 lg:absolute lg:bottom-[150px] lg:left-20 lg:mt-0 lg:max-w-[360px]">
          <p data-hf="" className="t-body-l text-ondark-muted">
            I design clear, accessible digital products — from the first user flow to a polished, consistent interface your team can ship.
          </p>
          <div data-hf="" className="flex flex-wrap gap-3">
            <Button href="/work">View my work</Button>
            <Button href={site.call} variant="outline-dark">Book a call</Button>
          </div>
        </div>

        {/* scroll cue */}
        <div data-hf="" className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[.25em] text-ondark-muted lg:flex">
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-accent" />
          </span>
          Scroll
        </div>
      </div>
    </section>
  );
}
