"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const INTERACTIVE = "a,button,[data-im],[data-tilt],summary,label,input,textarea,select";

/**
 * Custom cursor: dot + ring, plus a labelled bubble ("View", "Drag" …) that appears over
 * any element carrying `data-cursor="Label"`. Hidden on touch devices.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const tagText = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cu = dot.current!;
    const rg = ring.current!;
    const tg = tag.current!;
    gsap.set(tg, { scale: 0 });
    const cuX = gsap.quickTo(cu, "x", { duration: 0.1, ease: "power3" });
    const cuY = gsap.quickTo(cu, "y", { duration: 0.1, ease: "power3" });
    const rgX = gsap.quickTo(rg, "x", { duration: 0.6, ease: "power3" });
    const rgY = gsap.quickTo(rg, "y", { duration: 0.6, ease: "power3" });
    const tgX = gsap.quickTo(tg, "x", { duration: 0.35, ease: "power3" });
    const tgY = gsap.quickTo(tg, "y", { duration: 0.35, ease: "power3" });
    let labelled = false;
    const move = (e: PointerEvent) => {
      cuX(e.clientX);
      cuY(e.clientY);
      rgX(e.clientX);
      rgY(e.clientY);
      tgX(e.clientX);
      tgY(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const lab = t?.closest?.<HTMLElement>("[data-cursor]");
      if (lab) {
        labelled = true;
        if (tagText.current) tagText.current.textContent = lab.dataset.cursor ?? "";
        gsap.to(tg, { scale: 1, duration: 0.5, ease: "back.out(1.8)" });
        gsap.to([rg, cu], { scale: 0, duration: 0.3 });
      } else {
        labelled = false;
        gsap.to(tg, { scale: 0, duration: 0.3, ease: "power3.in" });
        gsap.to(cu, { scale: 1, duration: 0.3 });
        gsap.to(rg, { scale: t?.closest?.(INTERACTIVE) ? 1.9 : 1, duration: 0.5, ease: "power3" });
      }
    };
    const down = () => gsap.to(labelled ? tg : rg, { scale: labelled ? 0.82 : 0.55, duration: 0.35 });
    const up = () => gsap.to(labelled ? tg : rg, { scale: 1, duration: 0.5 });
    addEventListener("pointermove", move);
    addEventListener("pointerover", over);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[260] -ml-1 -mt-1 size-2 rounded-full bg-white mix-blend-difference [@media(hover:none)]:hidden" />
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[260] -ml-[23px] -mt-[23px] size-[46px] rounded-full border-[1.5px] border-white mix-blend-difference [@media(hover:none)]:hidden" />
      <div ref={tag} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[261] -ml-[42px] -mt-[42px] grid size-[84px] place-items-center rounded-full bg-accent text-xs font-bold uppercase tracking-[.06em] text-ink-950 [@media(hover:none)]:hidden">
        <span ref={tagText} />
      </div>
    </>
  );
}
