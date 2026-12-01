"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { nav } from "@/data/site";
import { motionPref } from "@/components/motion/motion-preference";
import { phase, revealNow } from "@/components/motion/phase";
import { scroller } from "@/components/motion/smooth-scroll";

type Runner = (href: string) => void;
let runner: Runner | null = null;

export function navigateWithTransition(href: string) {
  runner?.(href);
}

const focusMain = () => {
  document.getElementById("view")?.focus({ preventScroll: true });
};

/** Green wipe between routes + live-region announcement for assistive tech. */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const wipe = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const pending = useRef<(() => void) | null>(null);
  const scrollTopNext = useRef(false);

  useEffect(() => {
    runner = async (href) => {
      if (phase.transitioning) return;
      if (motionPref.get() || !wipe.current) {
        scrollTopNext.current = true;
        router.push(href);
        return;
      }
      phase.transitioning = true;
      scroller.stop();
      const base = "/" + (href.split("/")[1] ?? "");
      label.current!.textContent = nav.find((n) => n.href === base)?.label ?? "Iqbal Hasan";
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", wipe.current);
      await gsap
        .timeline()
        .set(wipe.current, { display: "block" })
        .set(panels, { yPercent: 101 })
        .set(label.current, { opacity: 0, y: 40 })
        .to(panels, { yPercent: 0, duration: 0.75, ease: "expo.inOut", stagger: 0.06 })
        .to(label.current, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, "-=.35");
      const arrived = new Promise<void>((res) => (pending.current = res));
      router.push(href);
      await arrived;
      scroller.toTop();
      gsap
        .timeline()
        .to(label.current, { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" })
        .to(panels, { yPercent: -101, duration: 0.85, ease: "expo.inOut", stagger: 0.06 }, 0.15)
        .add(() => revealNow(), "-=.55")
        .set(wipe.current, { display: "none" })
        .add(() => {
          scroller.start();
          focusMain();
        });
    };
    return () => {
      runner = null;
    };
  }, [router]);

  useEffect(() => {
    if (pending.current) {
      pending.current();
      pending.current = null;
    } else if (scrollTopNext.current) {
      scrollTopNext.current = false;
      scroller.toTop();
      focusMain();
    }
    const t = setTimeout(() => {
      if (live.current) live.current.textContent = "Navigated to " + document.title;
    }, 120);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <div ref={wipe} aria-hidden="true" className="fixed inset-0 z-[250] hidden">
        <div className="absolute inset-0 grid grid-cols-5">
          {[0, 1, 2, 3, 4].map((n) => (
            <div key={n} data-panel="" className="bg-ink-950 [&:nth-child(even)]:bg-forest-700" />
          ))}
        </div>
        <div className="absolute inset-0 grid place-items-center text-[clamp(40px,9vw,140px)] font-bold tracking-[-3px] text-accent">
          <span ref={label} />
        </div>
      </div>
      <div ref={live} className="sr-only" aria-live="polite" />
    </>
  );
}
