"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LayoutGrid, List } from "lucide-react";
import { motionPref } from "@/modules/motion/motion-preference";
import { projectCategories, projects } from "../data/projects";
import { WorkCard } from "./work-card";
import { categoryLabel, WorkList } from "./work-list";

gsap.registerPlugin(ScrollTrigger, Flip);

type Filter = (typeof projectCategories)[number];
const label = (f: Filter) => (f === "All" ? "All projects" : categoryLabel[f]);
const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.cat === f).length);

/** Halo-style project browser: filter chips with counts, grid/list view, FLIP-animated reflow. */
export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const grid = useRef<HTMLDivElement>(null);
  const flipped = useRef(false);
  const shown = projects.filter((p) => filter === "All" || p.cat === filter);

  // Keep the grid's hidden/visible cards in sync whenever the change wasn't animated by Flip.
  useLayoutEffect(() => {
    if (flipped.current) {
      flipped.current = false;
      return;
    }
    Array.from(grid.current?.children ?? []).forEach((c) => {
      const el = c as HTMLElement;
      el.style.display = filter === "All" || el.dataset.cat === filter ? "" : "none";
    });
  }, [filter, view]);

  useEffect(() => {
    if (view === "list") gsap.fromTo(".work-row", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" });
    ScrollTrigger.refresh();
  }, [view]);

  const choose = (f: Filter) => {
    if (f === filter) return;
    const cards = Array.from(grid.current?.children ?? []) as HTMLElement[];
    if (view === "grid" && cards.length && !motionPref.get()) {
      const state = Flip.getState(cards);
      cards.forEach((c) => {
        c.style.display = f === "All" || c.dataset.cat === f ? "" : "none";
      });
      flipped.current = true;
      Flip.from(state, {
        duration: 0.85,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.05,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.4 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
    setFilter(f);
  };

  const toggle = "grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-brand bg-transparent text-brand transition-colors duration-300 aria-pressed:bg-brand aria-pressed:text-white";

  return (
    <>
      <div className="work-toolbar">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
          {projectCategories.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-brand bg-transparent px-[20px] py-2.5 text-[15px] font-semibold text-brand transition-colors duration-300 aria-pressed:bg-brand aria-pressed:text-white"
            >
              {label(f)}
              <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs [button[aria-pressed=true]_&]:bg-white/20">{count(f)}</span>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Project layout" className="flex gap-2">
          <button type="button" className={toggle} aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => setView("grid")}>
            <LayoutGrid aria-hidden="true" size={18} />
          </button>
          <button type="button" className={toggle} aria-pressed={view === "list"} aria-label="List view" onClick={() => setView("list")}>
            <List aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      <div ref={grid} hidden={view !== "grid"} className="mt-14 grid grid-cols-[repeat(auto-fill,minmax(min(100%,420px),1fr))] gap-x-8 gap-y-11">
        {projects.map((p) => (
          <WorkCard key={p.id} project={p} />
        ))}
      </div>
      {view === "list" && <WorkList items={shown} />}
    </>
  );
}
