import { ArrowUpRight, Blocks, Component, MonitorSmartphone, Palette, PenTool, Smartphone, type LucideIcon } from "lucide-react";
import { SectionHead } from "@/components/ui/section-head";
import { TransitionLink } from "@/components/layout/transition-link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Card = {
  title: string;
  body: string;
  tags: string[];
  icon: LucideIcon;
  img?: string;
  caption?: string;
  href: string;
  layout: "wide" | "tall" | "plain";
  span: string;
};

const cards: Card[] = [
  {
    title: "UI/UX Design",
    body: "Research-led product design for web and mobile: user flows, wireframes and polished, accessible interfaces your developers can build with confidence.",
    tags: ["User flows", "Wireframes", "UI design", "Prototypes"],
    icon: PenTool,
    img: "/img/work/oxton/cover-sm.webp",
    caption: "Oxton · Workflow dashboard",
    href: "/work/oxton",
    layout: "wide",
    span: "lg:col-span-4",
  },
  {
    title: "Web Design",
    body: "Marketing sites and landing pages that explain your offer clearly and turn visitors into conversations.",
    tags: ["Landing pages", "Websites", "Responsive"],
    icon: MonitorSmartphone,
    img: "/img/work/techreion/cover-sm.webp",
    caption: "Techreion · Live website",
    href: "/work/techreion",
    layout: "tall",
    span: "lg:col-span-2",
  },
  {
    title: "Mobile App Design",
    body: "iOS and Android apps designed flow by flow, with every state covered.",
    tags: ["iOS", "Android", "Handoff"],
    icon: Smartphone,
    img: "/img/work/strive-fit/cover-sm.webp",
    caption: "Strive Fit · Fitness app",
    href: "/work/strive-fit",
    layout: "tall",
    span: "lg:col-span-2",
  },
  {
    title: "Webflow & Framer",
    body: "No-code builds for teams that want to edit their own site, with clean structure and reusable sections.",
    tags: ["Webflow", "Framer", "CMS", "Animations"],
    icon: Blocks,
    href: "/services",
    layout: "plain",
    span: "lg:col-span-2",
  },
  {
    title: "Branding & Identity",
    body: "Simple, flexible identities that work as well in the product as on a business card.",
    tags: ["Logo", "Colour", "Type"],
    icon: Palette,
    img: "/img/work/opsori/cover-sm.webp",
    caption: "Opsori Agro · Brand identity",
    href: "/work/opsori",
    layout: "tall",
    span: "lg:col-span-2",
  },
  {
    title: "Design Systems",
    body: "Tokens, components and documentation that keep your product consistent as the team and the product grow.",
    tags: ["Tokens", "Components", "Auto layout", "Docs"],
    icon: Component,
    img: "/img/work/projecta/cover-sm.webp",
    caption: "Projecta · Dashboard and components",
    href: "/work/projecta",
    layout: "wide",
    span: "lg:col-span-4",
  },
];

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-line-dark px-3 py-1 text-xs text-ondark-muted">{t}</li>
      ))}
    </ul>
  );
}

function Shot({ c, className }: { c: Card; className?: string }) {
  if (!c.img) return null;
  return (
    <figure className={cn("relative overflow-hidden rounded-2xl border border-line-dark bg-forest-800", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.img} alt={c.caption ?? ""} loading="lazy" decoding="async" className="size-full object-cover object-top transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]" />
      {c.caption && (
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink-950/80 px-3 py-1 text-[11px] font-medium text-ondark backdrop-blur">{c.caption}</figcaption>
      )}
    </figure>
  );
}

function ServiceCard({ c, i }: { c: Card; i: number }) {
  const Icon = c.icon;
  const head = (
    <div className="flex items-start justify-between gap-4">
      <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-ink-950">
        <Icon className="size-5" />
      </span>
      <span className="text-sm font-semibold text-ondark-muted">{String(i + 1).padStart(2, "0")}</span>
    </div>
  );
  const text = (
    <div className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 text-[clamp(22px,2vw,28px)] font-semibold tracking-[-0.02em] text-ondark">
        {c.title}
        <ArrowUpRight className="size-5 text-accent opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100" />
      </h3>
      <p className="text-[15px] leading-relaxed text-ondark-muted">{c.body}</p>
    </div>
  );

  return (
    <TransitionLink
      href={c.href}
      data-cursor="View"
      data-reveal=""
      className={cn(
        "group relative flex overflow-hidden rounded-[28px] border border-line-dark bg-forest-800/40 p-6 transition-[border-color,background-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/60 hover:bg-forest-800/70 lg:p-8",
        c.layout === "wide" ? "flex-col gap-8 md:flex-row" : "flex-col gap-6",
        c.span,
      )}
    >
      {c.layout === "wide" ? (
        <>
          <div className="flex flex-col justify-between gap-8 md:w-[44%]">
            {head}
            <div className="flex flex-col gap-5">
              {text}
              <Tags tags={c.tags} />
            </div>
          </div>
          <Shot c={c} className="aspect-[1920/1362] md:aspect-auto md:min-h-[300px] md:flex-1" />
        </>
      ) : c.layout === "tall" ? (
        <>
          {head}
          {text}
          <Shot c={c} className="mt-auto aspect-[1920/1362]" />
        </>
      ) : (
        <>
          {head}
          {text}
          <div className="mt-auto flex flex-col gap-6">
            <Tags tags={c.tags} />
            <div aria-hidden="true" className="grid grid-cols-3 gap-2">
              {["Hero", "Features", "Pricing", "Blog", "CMS", "Contact"].map((b, k) => (
                <span key={b} className={cn("rounded-xl border border-line-dark px-2 py-3 text-center text-[11px] text-ondark-muted transition-colors duration-500", k === 0 && "group-hover:border-accent group-hover:text-accent")}>{b}</span>
              ))}
            </div>
          </div>
        </>
      )}
    </TransitionLink>
  );
}

/** Home "What I do": a bento grid of services, each card showing a real project. */
export function HomeServices() {
  return (
    <section data-nav="dark" className="section relative overflow-hidden bg-ink-900 text-ondark">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="wrap relative">
        <SectionHead dark label="What I do" title="Services that move" accent="your product forward." intro="From a single screen to a complete product, I help you make the next design decision with confidence." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {cards.map((c, i) => (
            <ServiceCard key={c.title} c={c} i={i} />
          ))}
          <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-accent p-6 text-ink-950 md:col-span-2 lg:p-8" data-reveal="">
            <div className="flex flex-col gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-ink-950 text-accent"><ArrowUpRight className="size-5" /></span>
              <p className="text-[clamp(24px,2.2vw,32px)] font-semibold leading-tight tracking-[-0.02em]">Not sure which one you need?</p>
              <p className="text-[15px] leading-relaxed text-ink-950/75">Tell me about your product and I&apos;ll suggest the right next step. No pressure, no long forms.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={site.call} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-5 py-2.5 text-sm font-bold text-accent transition-transform hover:-translate-y-0.5">
                Book a call <ArrowUpRight className="size-4" />
              </a>
              <TransitionLink href="/services" className="inline-flex items-center gap-2 rounded-full border-2 border-ink-950 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-ink-950 hover:text-accent">
                All services
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
