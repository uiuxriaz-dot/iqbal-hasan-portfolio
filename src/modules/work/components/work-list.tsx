"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "@/shared/components/icons";
import { TransitionLink } from "@/modules/shell/transition-link";
import type { Project } from "../data/projects";
import { projectScreens } from "../data/project-screens";

export const categoryLabel = { Web: "Web App", Mobile: "Mobile App", Branding: "Branding" } as const;

/** Editorial list view: big project names with a preview that follows the cursor and tilts with its speed. */
export function WorkList({ items }: { items: Project[] }) {
  const preview = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string>("");
  const last = useRef(0);
  const api = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useEffect(() => {
    const el = preview.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
    api.current = {
      x: gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" }),
    };
  }, []);

  return (
    <>
      <ul
        className="work-list"
        onPointerMove={(e) => {
          api.current?.x(e.clientX);
          api.current?.y(e.clientY);
          gsap.to(preview.current, { rotate: gsap.utils.clamp(-12, 12, (e.clientX - last.current) * 0.5), duration: 0.4, overwrite: "auto" });
          last.current = e.clientX;
        }}
        onPointerLeave={() => gsap.to(preview.current, { scale: 0.6, opacity: 0, duration: 0.35 })}
      >
        {items.map((p, i) => (
          <li key={p.id}>
            <TransitionLink
              href={`/work/${p.id}`}
              data-reveal=""
              data-cursor="View"
              className="work-row"
              onPointerEnter={() => {
                setSrc(projectScreens[p.id]?.[0]?.src ?? "");
                gsap.to(preview.current, { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" });
              }}
            >
              <span className="work-row-num">0{i + 1}</span>
              <h3>{p.title.split(" — ")[0]}</h3>
              <span className="work-row-cat">{categoryLabel[p.cat]}</span>
              <span className="work-row-year">{p.tag}</span>
              <ArrowUpRight className="work-row-arrow" />
            </TransitionLink>
          </li>
        ))}
      </ul>
      <div ref={preview} aria-hidden="true" className="work-preview">
        {src && <img src={src} alt="" />}
      </div>
    </>
  );
}
