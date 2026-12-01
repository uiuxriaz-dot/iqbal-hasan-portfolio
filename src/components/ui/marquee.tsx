import { cn } from "@/lib/utils";

/** Infinite CSS marquee: content is rendered twice and slid by -50%. Pauses on hover. */
export function Marquee({ children, reverse, duration = 40, className, pause = true }: { children: React.ReactNode; reverse?: boolean; duration?: number; className?: string; pause?: boolean }) {
  return (
    <div className={cn("marquee-mask group/mq flex overflow-hidden", className)}>
      <div
        className={cn("flex w-max shrink-0", reverse ? "animate-marquee-r" : "animate-marquee", pause && "group-hover/mq:[animation-play-state:paused]")}
        style={{ ["--dur" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
