import { Marquee } from "@/components/ui/marquee";
import { Lines } from "@/components/ui/lines";
import { capabilities } from "@/data/content";
import { cn } from "@/lib/utils";

/** Figma "Capabilities reel": big statement + two rows of pills sliding in opposite directions. */
export function Capabilities() {
  return (
    <section data-nav="dark" className="relative overflow-hidden bg-ink-900 py-24 text-ondark lg:py-32">
      <div className="wrap text-center">
        <Lines className="t-display mx-auto text-[clamp(36px,5.4vw,80px)]" accentClass="text-accent" lines={["Everything your product needs.", { text: "One design partner.", accent: true }]} />
      </div>
      <div className="mt-14 flex flex-col gap-4">
        {capabilities.map((row, r) => (
          <Marquee key={r} reverse={r === 1} duration={r ? 92 : 76} repeat={2}>
            {row.map((c, i) => (
              <span
                key={c}
                className={cn(
                  "mr-4 inline-flex items-center gap-3 whitespace-nowrap rounded-full border px-7 py-4 text-[clamp(20px,2.2vw,32px)] font-medium tracking-[-0.02em] transition-colors duration-300",
                  (i + r) % 3 === 1 ? "border-accent bg-accent text-ink-950" : "border-line-dark text-ondark-muted hover:border-accent hover:text-ondark",
                )}
              >
                <span className={cn("size-2 rounded-full", (i + r) % 3 === 1 ? "bg-ink-950" : "bg-accent")} />
                {c}
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
