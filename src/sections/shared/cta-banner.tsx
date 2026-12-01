import { Button } from "@/components/ui/button";
import { Lines } from "@/components/ui/lines";

/** Figma "CTA banner": dark card with a 3D still-life on the right. */
export function CtaBanner({ title, accent, body, img, button = "Start a project", href = "/contact" }: { title: string; accent: string; body: string; img: string; button?: string; href?: string }) {
  return (
    <section data-nav="light" className="bg-paper py-20 lg:py-24">
      <div className="wrap">
        <div data-reveal="" data-spot="" className="spot group relative isolate overflow-hidden rounded-[32px] bg-ink-950 px-8 py-14 text-ondark shadow-[0_40px_80px_-40px_rgba(6,24,15,.6)] lg:px-16 lg:py-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-right opacity-70 transition-transform [transition-duration:1.6s] group-hover:scale-105 lg:w-[70%] lg:opacity-100" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-transparent" />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[560px]">
              <Lines className="t-h2 text-ondark" accentClass="text-accent" lines={[title, { text: accent, accent: true }]} />
              <p className="mt-4 text-[15px] text-ondark-muted">{body}</p>
            </div>
            <div className="relative z-[2]">
              <Button href={href}>{button}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
