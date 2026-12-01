"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { TransitionLink } from "./transition-link";
import { Button } from "@/components/ui/button";

/** Figma "Navbar". Switches between dark/light by reading `data-nav` of the section underneath it. */
export function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(pathname === "/");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = scrollY;
    const check = () => {
      const y = scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last + 2 ? true : y < last - 2 ? false : (h) => h);
      last = y;
      const sec = document
        .elementsFromPoint(innerWidth / 2, 44)
        .map((e) => e.closest<HTMLElement>("[data-nav]"))
        .find(Boolean);
      setDark(sec?.dataset.nav === "dark");
    };
    check();
    addEventListener("scroll", check, { passive: true });
    const t = setTimeout(check, 400);
    return () => {
      removeEventListener("scroll", check);
      clearTimeout(t);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!menu.current) return;
    if (open) {
      gsap.set(menu.current, { display: "flex" });
      gsap.fromTo(menu.current, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo(menu.current.querySelectorAll("[data-mi]"), { yPercent: 120 }, { yPercent: 0, stagger: 0.05, duration: 0.8, ease: "expo.out", delay: 0.25 });
    } else {
      gsap.to(menu.current, { clipPath: "circle(0% at 100% 0%)", duration: 0.5, ease: "expo.in", onComplete: () => { gsap.set(menu.current, { display: "none" }); } });
    }
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[transform,background-color,border-color,backdrop-filter] duration-500",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled ? (dark ? "border-b border-white/10 bg-ink-950/70 backdrop-blur-xl" : "border-b border-line/70 bg-paper/75 backdrop-blur-xl") : "border-b border-transparent",
        )}
      >
        <div className={cn("wrap flex items-center justify-between transition-[padding] duration-500", scrolled ? "py-3" : "py-5")}>
          <Logo dark={dark} />
          <nav aria-label="Main" className={cn("hidden items-start gap-1 rounded-full border p-1 lg:flex", dark ? "border-line-dark bg-glass" : "border-line bg-white/60")}>
            {nav.map((n) => (
              <TransitionLink
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full border px-4 py-2 text-[13px] font-medium leading-[1.4] transition-colors duration-300",
                  active(n.href)
                    ? dark ? "border-line-dark bg-glass text-ondark" : "border-line bg-mint-100 text-heading"
                    : dark ? "border-transparent text-ondark-muted hover:text-ondark" : "border-transparent text-body hover:text-heading",
                )}
              >
                {n.label}
              </TransitionLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button href={site.call} variant={dark ? "accent" : "dark"} className="hidden sm:inline-flex">
              Book a call
            </Button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className={cn("relative z-[2] grid size-11 place-items-center rounded-full border lg:hidden", open ? "border-white/20 text-ondark" : dark ? "border-line-dark text-ondark" : "border-line text-heading")}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>
      <div ref={menu} className="fixed inset-0 z-[99] hidden flex-col justify-between bg-ink-950 px-6 pb-10 pt-28 text-ondark lg:hidden" style={{ clipPath: "circle(0% at 100% 0%)" }}>
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {nav.map((n, i) => (
            <span key={n.href} className="overflow-hidden">
              <TransitionLink href={n.href} data-mi="" className={cn("flex items-baseline gap-4 py-1 text-[44px] font-semibold leading-tight tracking-[-0.04em]", active(n.href) ? "text-accent" : "text-ondark")}>
                <span className="text-xs font-bold tracking-widest text-ondark-muted">0{i + 1}</span>
                {n.label}
              </TransitionLink>
            </span>
          ))}
        </nav>
        <div className="flex flex-col gap-4">
          <a href={`mailto:${site.email}`} className="text-lg font-semibold">{site.email}</a>
          <Button href={site.whatsapp} variant="accent">Chat on WhatsApp</Button>
        </div>
      </div>
    </>
  );
}
