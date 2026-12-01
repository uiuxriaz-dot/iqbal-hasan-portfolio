import { ArrowUpRight, Globe } from "lucide-react";
import { TransitionLink } from "@/components/layout/transition-link";
import { liveHost, small, srcSet, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Live link pill: bold and green so it stands out wherever a project has a real site. */
export function LiveLink({ href, className, dark }: { href: string; className?: string; dark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor="Visit"
      className={cn(
        "group/live inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-colors",
        dark ? "bg-accent text-ink-950 hover:bg-white" : "bg-accent/15 text-accent-600 hover:bg-accent hover:text-ink-950",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-500 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-accent-600" />
      </span>
      <Globe className="size-3.5" />
      {liveHost(href)}
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/live:rotate-45" />
    </a>
  );
}

/** Project card: the cover image on its own (no text on top), then title, type and summary underneath. */
export function ProjectCard({ p, className, priority }: { p: Project; className?: string; priority?: boolean }) {
  return (
    <div className={cn("group", className)} data-reveal="">
      <TransitionLink href={`/work/${p.slug}`} data-cursor="View" className="block">
        <div className="relative aspect-[1920/1362] overflow-hidden rounded-[24px] border border-line bg-paper transition-[border-radius] duration-500 group-hover:rounded-[36px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={small(p.cover)}
            srcSet={srcSet(p.cover)}
            sizes="(min-width: 768px) 50vw, 100vw"
            decoding="async"
            alt={`${p.title} — ${p.type}`}
            loading={priority ? "eager" : "lazy"}
            className="size-full object-cover object-top transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
          />
          <span className="absolute bottom-5 right-5 grid size-12 scale-0 place-items-center rounded-full bg-accent text-ink-950 shadow-lg transition-transform duration-500 group-hover:scale-100">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-heading transition-colors group-hover:text-accent-600">{p.title}</h3>
          <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
            {p.caseStudy && <span className="rounded-full bg-heading px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Case study</span>}
            {p.type}
          </span>
        </div>
        <p className="mt-2 max-w-[560px] text-sm leading-relaxed text-body">{p.summary}</p>
      </TransitionLink>
      {p.live && <LiveLink href={p.live} className="mt-3" />}
    </div>
  );
}
