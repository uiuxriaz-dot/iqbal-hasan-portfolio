import { nav, site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { Lines } from "@/components/ui/lines";
import { Aurora } from "@/components/three/aurora";
import { Logo } from "./logo";
import { TransitionLink } from "./transition-link";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Figma "Footer": closing CTA, nav, contact and socials. */
export function Footer() {
  return (
    <footer data-nav="dark" className="relative overflow-hidden bg-ink-950 text-ondark">
      <Aurora className="pointer-events-none absolute inset-0 size-full opacity-40" bg="#06180f" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/40 to-ink-950" />
      <div className="wrap relative pb-10 pt-24 lg:pt-[120px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col gap-6">
            <SectionLabel dark>Let&apos;s talk</SectionLabel>
            <Lines className="t-display text-[clamp(40px,4.6vw,66px)] text-ondark" accentClass="text-accent" lines={["Have an idea worth building?", { text: "Let's make it real.", accent: true }]} />
          </div>
          <div className="flex shrink-0 flex-wrap gap-3" data-reveal="">
            <Button href="/contact">Start a project</Button>
            <Button href={site.call} variant="outline-dark">Book a 20-min call</Button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-y border-line-dark py-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <Logo dark />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {nav.map((n) => (
              <TransitionLink key={n.href} href={n.href} className="group relative text-[13px] font-medium text-ondark-muted transition-colors hover:text-ondark">
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </TransitionLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href={`mailto:${site.email}`} className="text-[15px] font-semibold text-ondark transition-colors hover:text-accent">
              {site.email}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" data-mag="" className="grid size-11 place-items-center rounded-full bg-accent text-ink-950 transition-transform hover:scale-110">
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[13px] text-ondark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.year} Iqbal Hasan. Designed with care in Dhaka.</p>
          <ul className="flex gap-6">
            {site.socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-ondark">{s.label}</a>
                ) : (
                  <span>{s.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p aria-hidden="true" className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[clamp(80px,19vw,300px)] leading-[0.8] tracking-[0.01em] text-white/[0.04]">
          IQBAL HASAN
        </p>
      </div>
    </footer>
  );
}
