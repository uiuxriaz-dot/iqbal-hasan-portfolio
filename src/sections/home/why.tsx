import { MessageCircle, Layers, FileCheck2, Check } from "lucide-react";
import { SectionHead } from "@/components/ui/section-head";
import { why } from "@/data/content";

const icons = [MessageCircle, Layers, FileCheck2];

export function Why() {
  return (
    <section data-nav="light" className="section bg-white">
      <div className="wrap">
        <SectionHead label="Why work with me" title="Good design." accent="A better partnership." intro="You get a designer who listens carefully, explains the thinking and takes the details seriously." />
        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div data-im="" data-tilt="" className="relative aspect-[640/480] overflow-hidden rounded-[28px] bg-ink-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-par="" src="/img/why-partnership.webp" alt="Two hands joining puzzle pieces — a collaborative partnership" className="absolute inset-0 size-full object-cover" loading="lazy" />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap justify-between gap-2 rounded-full border border-white/25 bg-ink-950/40 px-5 py-3 text-xs text-ondark backdrop-blur-md">
              {["Clear scope", "Shared feedback", "Careful delivery"].map((t) => (
                <span key={t} className="flex items-center gap-1.5"><Check className="size-3.5 text-accent" /> {t}</span>
              ))}
            </div>
          </div>
          <ul className="flex flex-col">
            {why.map((w, i) => {
              const Icon = icons[i];
              return (
                <li key={w.title} data-reveal="" className="group flex gap-5 border-b border-line py-8 first:pt-2">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest-700 transition-all duration-500 group-hover:rotate-6 group-hover:bg-accent group-hover:text-ink-950">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-accent-600">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="t-h5 mt-1 text-heading">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{w.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
