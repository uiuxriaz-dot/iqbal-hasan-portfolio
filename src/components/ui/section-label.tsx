import { cn } from "@/lib/utils";

/** Figma "Section Label": glowing dot + overline. */
export function SectionLabel({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)} data-reveal="">
      <span className={cn("relative grid size-6 place-items-center rounded-full", dark ? "bg-accent/15" : "bg-accent-600/10")}>
        <span className="size-2 animate-pulse rounded-full bg-accent-500" />
      </span>
      <span className={cn("t-overline", dark ? "text-ondark" : "text-heading")}>{children}</span>
    </div>
  );
}
