"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { Aurora as AuroraType } from "./aurora";
import type { HeroScene as HeroSceneType } from "./hero-scene";

/* Three.js is big, so these load after the page is ready, and only when the canvas is near the screen. */
const AuroraGL = dynamic(() => import("./aurora").then((m) => m.Aurora), { ssr: false });
const HeroGL = dynamic(() => import("./hero-scene").then((m) => m.HeroScene), { ssr: false });

function useNearScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return [ref, near] as const;
}

export function Aurora(props: ComponentProps<typeof AuroraType>) {
  const [ref, near] = useNearScreen<HTMLDivElement>();
  return near ? <AuroraGL {...props} /> : <div ref={ref} className={props.className} aria-hidden="true" />;
}

export function HeroScene(props: ComponentProps<typeof HeroSceneType>) {
  const [ref, near] = useNearScreen<HTMLDivElement>();
  return near ? <HeroGL {...props} /> : <div ref={ref} className={props.className} aria-hidden="true" />;
}
