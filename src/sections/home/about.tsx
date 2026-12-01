import { MapPin } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Button } from "@/components/ui/button";
import { stats } from "@/data/content";
import { ScrollFill } from "@/components/motion/scroll-fill";

/** Figma "About" (Home): portrait card, scroll-filled statement, counting stats. */
export function About() {
  return (
    <section data-nav="light" className="section bg-paper">
      <div className="wrap grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionLabel>About me</SectionLabel>
          <div data-im="" data-cursor="Hi!" className="relative aspect-[340/380] overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_30%,#3b2a6b,#140d24)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-par="" src="/img/about-hero.webp" alt="Iqbal Hasan smiling" className="absolute inset-0 size-full object-cover" loading="lazy" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-heading">
              <MapPin className="size-3.5 text-accent-600" /> Dhaka, Bangladesh
            </span>
          </div>
          <div data-reveal="">
            <Button href="/about" variant="dark">More about me</Button>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-16 lg:pt-14">
          <ScrollFill
            className="t-display text-[clamp(32px,3.9vw,56px)] leading-[1.15]"
            parts={[
              { text: "I design and build " },
              { text: "clear, accessible", accent: true },
              { text: " digital products that feel easy to use. From the first user flow to a polished, consistent interface." },
            ]}
          />
          <div className="grid gap-10 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} data-reveal="" className="border-b border-line pb-6">
                <p className="text-[clamp(48px,5vw,72px)] font-semibold leading-none tracking-[-0.04em] text-forest-700">
                  <span data-count={s.value} data-dec={s.dec} data-sfx={s.sfx}>
                    {s.value.toFixed(s.dec)}
                    {s.sfx}
                  </span>
                </p>
                <p className="mt-4 text-sm font-semibold text-heading">{s.label}</p>
                <p className="mt-1 text-xs text-muted">{s.note}</p>
                <span className="relative mt-5 block h-0.5 w-full bg-line"><span className="absolute inset-y-0 left-0 w-2/5 bg-accent" /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
