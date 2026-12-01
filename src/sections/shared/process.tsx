import { Check } from "lucide-react";
import { SectionHead } from "@/components/ui/section-head";
import { process } from "@/data/content";

/** Figma "How I Work": stacked sticky cards that pile up as you scroll. */
export function Process({ label = "How I work", title = "From the first idea", accent = "to the final detail.", intro = "A thoughtful process with clear checkpoints. You stay involved, and every stage moves the design forward." }: { label?: string; title?: string; accent?: string; intro?: string }) {
  return (
    <section data-nav="light" className="section bg-paper">
      <div className="wrap">
        <SectionHead label={label} title={title} accent={accent} intro={intro} />
        <ol className="mt-14 flex flex-col gap-6 lg:mt-16">
          {process.map((s, i) => (
            <li key={s.n} className="sticky" style={{ top: `${96 + i * 24}px` }}>
              <article className="grid gap-8 overflow-hidden rounded-[28px] border border-line bg-white p-6 shadow-[0_-20px_60px_-30px_rgba(6,24,15,.25)] lg:grid-cols-2 lg:gap-12 lg:p-10">
                <div className="relative flex flex-col">
                  <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 select-none text-[clamp(90px,11vw,160px)] font-semibold leading-[0.8] tracking-[-0.06em] text-mint-100">{s.n}</span>
                  <p className="relative flex items-center gap-3">
                    <span className="text-2xl font-medium text-heading">{s.n}</span>
                    <span className="t-overline text-[10px] text-accent-600">{s.kicker}</span>
                  </p>
                  <h3 className="t-h3 relative mt-4 text-heading">{s.title}</h3>
                  <p className="relative mt-4 max-w-[440px] text-[15px] leading-relaxed text-body">{s.body}</p>
                  <ul className="relative mt-6 flex flex-col gap-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm font-medium text-heading">
                        <Check className="size-4 text-accent-600" strokeWidth={2.5} /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div data-im="" className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-ink-900 lg:aspect-auto lg:min-h-[280px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img data-par="" src={s.img} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
