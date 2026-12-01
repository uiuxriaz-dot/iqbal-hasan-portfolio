"use client";

import { useEffect, useRef } from "react";

/** Thin reading-progress bar under the navbar. */
export function ReadProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return <div ref={bar} aria-hidden="true" className="fixed inset-x-0 top-0 z-[120] h-[3px] origin-left scale-x-0 bg-accent" />;
}
