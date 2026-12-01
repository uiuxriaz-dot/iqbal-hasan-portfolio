"use client";

import type { ReactNode, MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/layout/transition-link";
import { cn } from "@/lib/utils";

const styles = {
  accent: "bg-accent text-ink-950 hover:bg-[#45e08a]",
  dark: "bg-forest-700 text-ondark hover:bg-[#0a4a30]",
  "outline-dark": "border border-line-dark text-ondark hover:bg-white/10",
  "outline-light": "border border-line text-heading hover:bg-white",
  light: "bg-white text-heading hover:bg-mint-100",
} as const;

export type ButtonVariant = keyof typeof styles;

type Props = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  icon?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  disabled?: boolean;
};

function ripple(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const s = Math.max(r.width, r.height);
  const dot = document.createElement("span");
  dot.className = "ripple";
  Object.assign(dot.style, { width: `${s}px`, height: `${s}px`, left: `${e.clientX - r.left - s / 2}px`, top: `${e.clientY - r.top - s / 2}px` });
  el.appendChild(dot);
  setTimeout(() => dot.remove(), 700);
}

/** Brand pill button (Figma "Button", Align UI Buttons [1.1] + arrow-up-right). Magnetic on hover, ripple on click. */
export function Button({ children, href, variant = "accent", icon = true, className, type = "button", onClick, disabled }: Props) {
  const cls = cn(
    "group relative inline-flex shrink-0 select-none items-center justify-center gap-1.5 overflow-hidden rounded-full py-3 pl-5 pr-4 text-sm font-semibold leading-5 tracking-[-0.006em] transition-[background-color,transform] duration-300 active:scale-[0.97] disabled:opacity-60",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span className="relative z-[1] px-1">{children}</span>
      {icon && (
        <span className="relative z-[1] grid size-5 place-items-center overflow-hidden">
          <ArrowUpRight className="size-[15px] transition-transform duration-500 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-5 group-hover:translate-x-5" strokeWidth={2} />
          <ArrowUpRight className="absolute size-[15px] -translate-x-5 translate-y-5 transition-transform duration-500 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2} />
        </span>
      )}
    </>
  );
  const click = (e: MouseEvent<HTMLElement>) => {
    ripple(e);
    onClick?.(e);
  };
  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls} onClick={click} data-mag="">
        {inner}
      </a>
    ) : (
      <TransitionLink href={href} className={cls} onClick={click} data-mag="">
        {inner}
      </TransitionLink>
    );
  }
  return (
    <button type={type} className={cls} onClick={click} disabled={disabled} data-mag="">
      {inner}
    </button>
  );
}
