import { cn } from "@/lib/utils";

type Line = string | { text: string; accent?: boolean };

/** Multi-line heading whose lines slide up on scroll (see page-motion `data-line`). */
export function Lines({ lines, accentClass = "text-accent-600", className, as: Tag = "h2" }: { lines: Line[]; accentClass?: string; className?: string; as?: "h1" | "h2" | "h3" | "p" }) {
  return (
    <Tag className={className}>
      {lines.map((l, i) => {
        const o = typeof l === "string" ? { text: l } : l;
        return (
          <span key={i} className="line-mask">
            <span data-line="" className={cn(o.accent && accentClass)}>
              {o.text}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
