"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { TransitionLink } from "@/components/layout/transition-link";
import { cn } from "@/lib/utils";

type Item = { title: string; body: string; tags: string[]; img: string; caption: string };

/** Figma "Services" list: numbered rows, one open at a time, with a tilted preview card. */
export function ServicesAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-16 border-t border-line-dark">
      {items.map((s, i) => {
        const on = open === i;
        return (
          <li key={s.title} data-reveal="" className="border-b border-line-dark">
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? -1 : i)}
              className="group grid w-full grid-cols-[48px_1fr_auto] items-center gap-4 py-7 text-left lg:grid-cols-[88px_1fr_auto] lg:py-8"
            >
              <span className="self-start pt-2 text-sm font-semibold text-accent lg:text-base">{String(i + 1).padStart(2, "0")}</span>
              <span className={cn("t-h3 transition-[color,transform] duration-500 group-hover:translate-x-2", on ? "text-mint-200" : "text-ondark")}>{s.title}</span>
              <span className={cn("grid size-11 place-items-center rounded-full border transition-all duration-500", on ? "rotate-0 border-accent bg-accent text-ink-950" : "border-line-dark text-ondark group-hover:border-accent")}>
                {on ? <ArrowUpRight className="size-5" /> : <Plus className="size-5" />}
              </span>
            </button>
            <div className={cn("grid transition-[grid-template-rows] duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <div className="grid gap-8 pb-10 pl-[64px] lg:grid-cols-[1fr_340px] lg:pl-[104px]">
                  <div className={cn("flex flex-col gap-6 transition-all duration-700", on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}>
                    <p className="max-w-[520px] text-[15px] leading-relaxed text-ondark-muted">{s.body}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span key={t} className="rounded-full border border-line-dark px-3 py-1.5 text-xs text-ondark">{t}</span>
                      ))}
                    </div>
                    <TransitionLink href="/services" className="group/l inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Explore this service <ArrowUpRight className="size-4 transition-transform group-hover/l:rotate-45" />
                    </TransitionLink>
                  </div>
                  <figure className={cn("rounded-2xl border border-line-dark bg-forest-800/60 p-2 transition-all duration-700", on ? "rotate-[-3deg] opacity-100" : "rotate-0 opacity-0")}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.img} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" loading="lazy" />
                    <figcaption className="px-2 pb-1 pt-2.5 text-xs text-ondark-muted">{s.caption}</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
