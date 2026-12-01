"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { categories, projects, type Project, small } from "@/data/projects";
import { ProjectCard } from "@/sections/shared/project-card";
import { TransitionLink } from "@/components/layout/transition-link";
import { motionPref } from "@/components/motion/motion-preference";
import { cn } from "@/lib/utils";

gsap.registerPlugin(Flip);
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Work index: filter chips (animated with Flip), grid or list view, cursor-following preview in list view. */
export function WorkBrowser() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const shown = (p: Project) => cat === "All" || p.category === cat;

  const pick = (c: (typeof categories)[number]) => {
    if (grid.current && !motionPref.get()) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-flip]"));
    setCat(c);
  };

  useIso(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.8,
      ease: "expo.inOut",
      stagger: 0.02,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.4 }),
    });
    flipState.current = null;
  }, [cat]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4" data-reveal="">
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const n = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => pick(c)}
                className={cn("rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 active:scale-95", cat === c ? "border-forest-700 bg-forest-700 text-ondark" : "border-line bg-white text-heading hover:border-forest-700")}
              >
                {c === "All" ? "All work" : c} <span className={cn("ml-1 text-[11px]", cat === c ? "text-accent" : "text-muted")}>{String(n).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
        <div className="flex rounded-full border border-line bg-white p-1">
          {(["grid", "list"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} aria-pressed={view === v} aria-label={`${v} view`} className={cn("grid size-9 place-items-center rounded-full transition-colors", view === v ? "bg-forest-700 text-ondark" : "text-body hover:text-heading")}>
              {v === "grid" ? <LayoutGrid className="size-4" /> : <List className="size-4" />}
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <div ref={grid} className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-14">
          {projects.map((p, i) => (
            <div key={p.slug} data-flip="" data-flip-id={p.slug} className={cn(!shown(p) && "hidden")}>
              <ProjectCard p={p} priority={i < 2} />
            </div>
          ))}
        </div>
      ) : (
        <IndexList list={projects.filter(shown)} />
      )}
    </>
  );
}

function IndexList({ list }: { list: Project[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Project | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 120);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="mt-12 lg:mt-14" onPointerLeave={() => setHover(null)}>
      <ul className="border-t border-line">
        {list.map((p, i) => (
          <li key={p.slug} data-reveal="">
            <TransitionLink href={`/work/${p.slug}`} onPointerEnter={() => setHover(p)} className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 border-b border-line py-6 transition-colors hover:bg-white md:grid-cols-[60px_1.2fr_1fr_140px_48px] lg:px-4">
              <span className="text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[clamp(22px,2.6vw,36px)] font-semibold tracking-[-0.03em] text-heading transition-transform duration-500 group-hover:translate-x-3">{p.title}</span>
              <span className="hidden text-sm text-body md:block">{p.industry}</span>
              <span className="hidden text-xs text-muted md:block">{p.type}</span>
              <span className="grid size-11 place-items-center rounded-full border border-line text-heading transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent">
                <ArrowUpRight className="size-5" />
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
      <div ref={box} aria-hidden="true" className={cn("pointer-events-none fixed left-0 top-0 z-50 hidden w-[340px] overflow-hidden rounded-2xl shadow-2xl transition-[opacity,transform] duration-300 lg:block", hover ? "scale-100 opacity-100" : "scale-75 opacity-0")}>
        {list.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.slug} src={small(p.cover)} loading="lazy" alt="" className={cn("aspect-[1920/1362] w-full object-cover object-top", hover?.slug === p.slug ? "block" : "hidden")} />
        ))}
      </div>
    </div>
  );
}
