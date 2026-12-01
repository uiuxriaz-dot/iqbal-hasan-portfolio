import { cn } from "@/lib/utils";

/** Infinite CSS marquee: content (optionally repeated so it is wider than the screen) is rendered twice and slid by -50%. Pauses on hover. */
export function Marquee({ children, reverse, duration = 40, className, pause = true, repeat = 1 }: { children: React.ReactNode; reverse?: boolean; duration?: number; className?: string; pause?: boolean; repeat?: number }) {
  return (
    <div className={cn("marquee-mask group/mq flex overflow-hidden", className)}>
      <div
        className={cn("flex w-max shrink-0", reverse ? "animate-marquee-r" : "animate-marquee", pause && "group-hover/mq:[animation-play-state:paused]")}
        style={{ ["--dur" as string]: `${duration}s` }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1 ? true : undefined}>
            {Array.from({ length: repeat }, (_, i) => (
              <div key={i} className="flex shrink-0 items-center" aria-hidden={i > 0 ? true : undefined}>{children}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
