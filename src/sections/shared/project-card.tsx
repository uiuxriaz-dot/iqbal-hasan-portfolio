import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/layout/transition-link";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Figma "Project Card": coloured frame with eyebrow, title and the screenshot rising from the bottom. */
export function ProjectCard({ p, className, priority }: { p: Project; className?: string; priority?: boolean }) {
  return (
    <TransitionLink href={`/work/${p.slug}`} data-cursor="View" className={cn("group block", className)} data-reveal="">
      <div data-spot="" className="spot relative aspect-[704/448] overflow-hidden rounded-[28px] transition-[border-radius] duration-500 group-hover:rounded-[40px]" style={{ background: p.bg }}>
        <div className="relative z-[2] flex items-start justify-between p-5 lg:p-8">
          <div>
            <p className="t-overline text-[10px]" style={{ color: p.muted }}>{p.eyebrow}</p>
            <p className="mt-1 text-[clamp(24px,2.4vw,36px)] font-semibold leading-tight tracking-[-0.03em]" style={{ color: p.ink }}>{p.title}</p>
          </div>
          <span className="text-xs font-medium" style={{ color: p.muted }}>{p.badge}</span>
        </div>
        <div className="absolute inset-x-5 bottom-0 top-[30%] overflow-hidden rounded-t-xl shadow-[0_-10px_40px_-10px_rgba(0,0,0,.25)] transition-transform duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-3 lg:inset-x-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt={`${p.title} — ${p.sub}`} loading={priority ? "eager" : "lazy"} className="size-full object-cover object-top transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
        </div>
        <span className="absolute bottom-5 right-5 z-[3] grid size-12 scale-0 place-items-center rounded-full bg-accent text-ink-950 transition-transform duration-500 group-hover:scale-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-heading transition-colors group-hover:text-accent-600">{p.title}</h3>
        <span className="shrink-0 text-xs text-muted">{p.meta}</span>
      </div>
      <p className="mt-2 max-w-[560px] text-sm leading-relaxed text-body">{p.summary}</p>
    </TransitionLink>
  );
}
