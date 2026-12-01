import { Button } from "@/components/ui/button";
import { plans } from "@/data/content";

/** Figma "Plans Strip": a compact pricing reminder at the end of Work and Contact. */
export function PlansStrip({ light }: { light?: boolean }) {
  return (
    <section data-nav={light ? "light" : "dark"} className={light ? "bg-paper pb-6" : "bg-ink-900 py-16 lg:py-20"}>
      <div className="wrap">
        <div data-reveal="" className="flex flex-col gap-8 rounded-[28px] border border-accent/25 bg-gradient-to-r from-forest-700 to-ink-850 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
          <div>
            <p className="t-overline text-[11px] text-accent">Ways to work</p>
            <p className="mt-2 max-w-[300px] text-xl font-semibold leading-snug text-ondark lg:text-2xl">Plans from $1,200. Fixed quote after a short call.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {plans.map((p) => (
              <div key={p.name} className={`flex items-center gap-3 rounded-2xl border p-2 pr-5 transition-transform duration-500 hover:-translate-y-1 ${p.popular ? "border-accent/50 bg-white/[0.06]" : "border-line-dark bg-white/[0.03]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt="" className="size-12 rounded-xl object-cover" loading="lazy" />
                <span>
                  <span className="block text-xs text-ondark-muted">{p.name}</span>
                  <span className="text-lg font-semibold text-ondark">${p.price.toLocaleString("en-US")}{p.unit === "/ month" ? "/mo" : ""}</span>
                </span>
              </div>
            ))}
          </div>
          <Button href="/services#plans">See all plans</Button>
        </div>
      </div>
    </section>
  );
}
