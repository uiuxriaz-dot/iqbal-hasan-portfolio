import { TransitionLink } from "./transition-link";
import { cn } from "@/lib/utils";

/** "riaz." mark: an R drawn as one stroke, a green leg kicking forward and the spark dot. */
export function Mark({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={cn("size-11", className)} aria-hidden="true">
      <rect width="44" height="44" rx="12.47" fill={dark ? "#34D27B" : "#06120D"} />
      <path className="mark-stroke" d="M14.67 33.73V11h8.8a6.23 6.23 0 0 1 0 12.47H15.4" fill="none" strokeWidth="4.77" strokeLinecap="round" strokeLinejoin="round" stroke={dark ? "#06120D" : "#FFFFFF"} />
      <path className="mark-leg origin-[22px_24px] transition-transform duration-500 group-hover:rotate-[-14deg]" d="M22.73 24.2 30.07 33" fill="none" strokeWidth="4.77" strokeLinecap="round" stroke={dark ? "#FFFFFF" : "#34D27B"} />
      <circle className="mark-dot transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" cx="34.47" cy="9.53" r="2.57" fill={dark ? "#FFFFFF" : "#34D27B"} />
    </svg>
  );
}

/** Figma "Logo": mark + "Riaz." wordmark with the real name underneath. */
export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <TransitionLink href="/" aria-label="Riaz, Iqbal Hasan, home" className={cn("group flex items-center gap-3", className)}>
      <Mark dark={dark} className="transition-transform duration-500 group-hover:scale-105" />
      {/* Wordmark exported from the Figma "Logo" component, so the lettering matches exactly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark ? "/img/wordmark-dark.svg" : "/img/wordmark-light.svg"} alt="" width={80} height={47} className="h-[47px] w-auto" />
    </TransitionLink>
  );
}
