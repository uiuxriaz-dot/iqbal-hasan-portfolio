import { Quote } from "lucide-react";
import { SectionHead } from "@/components/ui/section-head";
import { Stars } from "@/components/ui/icons";
import { testimonials } from "@/data/content";

/** Figma "Testimonials": the real client review, with its project visual. */
export function Testimonials() {
  const t = testimonials[0];
  return (
    <section data-nav="light" className="section bg-paper">
      <div className="wrap">
        <SectionHead label="Client conversations" title="The partnership." accent="From their perspective." intro="Real words from a real client. More reviews live on my Upwork and Fiverr profiles." />
        <figure data-reveal="" className="mt-14 grid gap-8 rounded-[28px] border border-line bg-white p-5 lg:mt-16 lg:grid-cols-[440px_1fr] lg:items-center lg:gap-14 lg:p-6">
          <div data-im="" className="relative aspect-[16/11] overflow-hidden rounded-[20px] bg-ink-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-par="" src={t.img} alt="Pure Bullion brand visual" className="absolute inset-0 size-full object-cover" loading="lazy" />
          </div>
          <div className="flex flex-col gap-8 pb-4 lg:pr-10">
            <Quote className="size-10 text-accent" />
            <Stars className="size-4" />
            <blockquote className="text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.3] tracking-[-0.02em] text-forest-700">“{t.quote}”</blockquote>
            <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <span>
                <span className="block font-semibold text-heading">{t.name}</span>
                <span className="text-sm text-muted">{t.role}</span>
              </span>
              <span className="rounded-full bg-mint-100 px-3 py-1.5 text-xs font-medium text-accent-600">{t.project}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
