import type { Metadata } from "next";
import { Layers, MessageCircle, FileCode2, PenTool, Search, Boxes } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { SectionHead } from "@/components/ui/section-head";
import { Lines } from "@/components/ui/lines";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/sections/shared/cta-banner";
import { principles, experience, toolkit } from "@/data/content";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "About", description: "Iqbal Hasan (Riaz) is a UI/UX designer in Dhaka, Bangladesh with 2.5 years of experience and 150+ projects across websites, mobile apps and SaaS." };

const aboutStats = [
  { v: 2.5, d: 1, s: "", label: "Years in UI/UX design", note: "Since 2024" },
  { v: 150, d: 0, s: "+", label: "Projects completed", note: "Web, mobile & SaaS" },
  { v: 4.9, d: 1, s: "/5", label: "Client rating", note: "Upwork, Fiverr & direct" },
  { v: 24, d: 0, s: "h", label: "Reply time", note: "On every new brief" },
];
const strip = [
  { src: "/img/projects/mojo-blend.webp", cap: "Mojo Blend · brand & ordering" },
  { src: "/img/gallery/tandem-2.webp", cap: "Tandem · task board" },
  { src: "/img/gallery/play-tennis-2.webp", cap: "Play Tennis · coaches page" },
  { src: "/img/projects/elara.webp", cap: "ÉLARA · perfume store" },
];
const toolIcons = [PenTool, Search, Boxes];
const prIcons = [MessageCircle, Layers, Boxes, FileCode2];

export default function AboutPage() {
  return (
    <>
      <section data-nav="light" className="bg-mint-50/60 pb-20 pt-32 lg:pb-28 lg:pt-40">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <SectionLabel>About me</SectionLabel>
            <Lines as="h1" className="t-display text-[clamp(44px,5.6vw,80px)] text-heading" lines={["A designer who", "thinks like a", { text: "product owner.", accent: true }]} />
            <p className="t-body-l max-w-[520px] text-body" data-reveal="">
              I’m Iqbal Hasan — Riaz to friends — a UI/UX designer based in Bangladesh. Over the past two and a half years I’ve designed websites, mobile apps and product dashboards for startups and growing teams — from first sketch to developer handoff.
            </p>
            <div className="flex flex-wrap gap-3" data-reveal="">
              <Button href="/contact" variant="dark">Start a project</Button>
              <Button href={site.whatsapp} variant="outline-light">Say hi on WhatsApp</Button>
            </div>
          </div>
          <div data-im="" data-tilt="" className="relative aspect-[590/600] overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_50%_30%,#1e6b45,#06180f)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-par="" src="/img/about-portrait.webp" alt="Portrait of Iqbal Hasan" className="absolute inset-0 size-full object-cover object-[50%_20%]" />
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-heading"><span className="size-2 animate-pulse rounded-full bg-accent-500" /> Available for new projects</span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-7 pt-24 text-ondark">
              <p className="text-xl font-semibold">Iqbal Hasan</p>
              <p className="text-sm text-ondark-muted">UI/UX & Product Designer · Dhaka, BD</p>
            </div>
          </div>
        </div>
        <div className="wrap mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {aboutStats.map((s) => (
            <div key={s.label} data-reveal="" className="border-b border-line pb-6">
              <p className="text-[clamp(52px,5.4vw,80px)] font-semibold leading-none tracking-[-0.04em] text-forest-700"><span data-count={s.v} data-dec={s.d} data-sfx={s.s}>{s.v}{s.s}</span></p>
              <p className="mt-4 text-sm font-semibold text-heading">{s.label}</p>
              <p className="mt-1 text-xs text-muted">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section data-nav="light" className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <SectionLabel>My story</SectionLabel>
            <Lines className="t-h2 text-heading" lines={["From curious", "freelancer to", "product partner."]} />
          </div>
          <div className="flex flex-col gap-6 text-[17px] leading-[1.75] text-body" data-reveal="">
            <p>I started out redesigning landing pages for small businesses. Somewhere along the way I realised the best-looking screen means little if people can’t finish what they came to do — so I went deep into research, flows and systems.</p>
            <p>Today I work as a design partner for founders and product teams. I join early, ask the uncomfortable questions, and stay through launch so the details that matter actually ship.</p>
            <blockquote className="rounded-2xl border-l-4 border-accent bg-mint-50 px-7 py-6 text-xl font-medium text-forest-700">“Good design is invisible. People only notice it when it’s missing.”</blockquote>
          </div>
        </div>
        <div className="mt-20 flex gap-6 overflow-x-auto px-5 pb-4 no-scrollbar sm:px-8 lg:px-20">
          {strip.map((s, i) => (
            <figure key={s.src} className={cn("w-[78vw] shrink-0 sm:w-[46vw] lg:w-[34vw]", i % 2 && "lg:mt-16")} data-reveal="">
              <div data-im="" className="aspect-[4/3] overflow-hidden rounded-[24px] bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img data-par="" src={s.src} alt={s.cap} className="size-full object-cover object-top" loading="lazy" />
              </div>
              <figcaption className="mt-3 text-xs text-muted">{s.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section data-nav="dark" className="section bg-ink-900 text-ondark">
        <div className="wrap">
          <SectionHead dark size="h2" label="How I think" title="Principles I" accent="design by" intro="Four habits that keep every project honest, from the first workshop to the final file." />
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            {principles.map((p, i) => {
              const Icon = prIcons[i];
              return (
                <article key={p.title} data-reveal="" data-spot="" className={cn("spot group relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[24px] border border-line-dark p-7 lg:min-h-[340px]", i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt="" className="absolute inset-0 -z-10 size-full object-cover transition-transform [transition-duration:1.4s] group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" />
                  <span className="absolute left-6 top-6 grid size-10 place-items-center rounded-xl border border-accent/30 bg-ink-950/50 text-accent backdrop-blur"><Icon className="size-[18px]" /></span>
                  <span className="absolute right-6 top-7 text-xs text-ondark-muted">0{i + 1} / 04</span>
                  <h3 className="t-h5">{p.title}</h3>
                  <p className="mt-2 max-w-[380px] text-sm leading-relaxed text-ondark-muted">{p.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section data-nav="light" className="section bg-paper">
        <div className="wrap">
          <SectionLabel>Experience</SectionLabel>
          <Lines className="t-display mt-6 text-heading" lines={["Where I’ve been building"]} />
          <ul className="mt-12 border-t border-line">
            {experience.map((e) => (
              <li key={e.title} data-reveal="" className="group grid gap-3 border-b border-line py-7 transition-colors hover:bg-white md:grid-cols-[160px_1fr_1.2fr_auto] md:items-center md:gap-8 lg:px-4">
                <span className="text-sm text-muted">{e.when}</span>
                <span>
                  <span className="block text-lg font-semibold text-heading transition-transform duration-500 group-hover:translate-x-2">{e.title}</span>
                  <span className="text-xs text-muted">{e.where}</span>
                </span>
                <span className="text-sm leading-relaxed text-body">{e.body}</span>
                <span className={cn("justify-self-start rounded-full px-3 py-1 text-xs font-medium", e.current ? "bg-accent text-ink-950" : "bg-mint-100 text-forest-700")}>{e.when === "Ongoing" ? "Ongoing" : e.current ? "Current" : "Past"}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-nav="light" className="section bg-mint-50">
        <div className="wrap">
          <SectionLabel>Toolkit</SectionLabel>
          <Lines className="t-h2 mt-6 text-heading" lines={["Tools & skills I use daily"]} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {toolkit.map((t, i) => {
              const Icon = toolIcons[i];
              return (
                <div key={t.title} data-reveal="" className="rounded-[24px] bg-white p-7 transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-mint-100 text-forest-700"><Icon className="size-[18px]" /></span>
                    <h3 className="text-lg font-semibold text-heading">{t.title}</h3>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {t.items.map((x) => <span key={x} className="rounded-full border border-line px-3 py-1.5 text-xs text-heading transition-colors hover:border-accent hover:bg-mint-50">{x}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner title="Let’s build something" accent="people love." body="Tell me about your product — I reply within 24 hours." img="/img/bg-about-cta.webp" />
    </>
  );
}
