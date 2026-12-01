import { CircleCheck } from "lucide-react";
import { SectionHead } from "@/components/ui/section-head";
import { Button } from "@/components/ui/button";
import { plans } from "@/data/content";
import { cn } from "@/lib/utils";

/** Figma "Pricing": three dark glass cards with 3D still-life images; the middle one glows. */
export function Pricing({ label = "Pricing" }: { label?: string }) {
  return (
    <section data-nav="dark" className="section relative overflow-hidden bg-ink-850 text-ondark">
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="wrap relative">
        <SectionHead dark size="h2" label={label} title="Choose how we work" accent="together" intro="Transparent starting prices. Every project gets a fixed quote after a short call." />
        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              data-reveal=""
              data-spot=""
              className={cn(
                "spot group flex flex-col rounded-[24px] border p-3 transition-transform duration-500 hover:-translate-y-2",
                p.popular ? "border-accent/50 bg-gradient-to-b from-forest-800 to-ink-900 shadow-[0_40px_100px_-30px_rgba(52,210,123,.45)] lg:-my-4" : "border-line-dark bg-white/[0.03]",
              )}
            >
              <div className="relative aspect-[380/220] overflow-hidden rounded-[18px] bg-ink-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt="" className="absolute inset-0 size-full object-cover transition-transform [transition-duration:1.2s] group-hover:scale-110" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.popular && <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-ink-950">Most popular</span>}
                </div>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="text-[clamp(44px,4.4vw,64px)] font-semibold leading-none tracking-[-0.04em]">
                    $<span data-count={p.price} data-sep="1" data-sfx="">{p.price.toLocaleString("en-US")}</span>
                  </span>
                  <span className="text-xs text-ondark-muted">{p.unit}</span>
                </p>
                <p className="mt-4 border-b border-line-dark pb-6 text-sm leading-relaxed text-ondark-muted">{p.body}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-3.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-sm text-ondark">
                      <CircleCheck className="size-[18px] text-accent" /> {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/contact" variant={p.popular ? "accent" : "outline-dark"}>Get a quote</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
