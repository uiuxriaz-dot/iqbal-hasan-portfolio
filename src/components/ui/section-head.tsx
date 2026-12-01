import { cn } from "@/lib/utils";
import { SectionLabel } from "./section-label";
import { Lines } from "./lines";

type Props = {
  label: string;
  title: string;
  accent?: string;
  intro?: string;
  dark?: boolean;
  aside?: React.ReactNode;
  className?: string;
  size?: "display" | "h2";
  as?: "h1" | "h2";
  stack?: boolean;
};

/** Section header: label + two-tone heading on the left, intro (or custom aside) on the right. */
export function SectionHead({ label, title, accent, intro, dark, aside, className, size = "display", as = "h2", stack }: Props) {
  return (
    <div className={cn("flex flex-col gap-8", !stack && "lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="flex flex-col gap-6">
        <SectionLabel dark={dark}>{label}</SectionLabel>
        <Lines
          as={as}
          className={cn(size === "display" ? "t-display" : "t-h2", dark ? "text-ondark" : "text-heading")}
          accentClass={dark ? "text-accent" : "text-accent-600"}
          lines={accent ? [title, { text: accent, accent: true }] : [title]}
        />
      </div>
      {aside ?? (intro && <p className={cn("t-body-l max-w-[400px]", dark ? "text-ondark-muted" : "text-body")} data-reveal="">{intro}</p>)}
    </div>
  );
}
