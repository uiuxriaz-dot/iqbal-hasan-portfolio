import type { Metadata } from "next";
import { Check, FileSearch, Workflow, MonitorSmartphone, Component, MousePointerClick, FileCode2 } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { SectionHead } from "@/components/ui/section-head";
import { Lines } from "@/components/ui/lines";
import { Button } from "@/components/ui/button";
import { ServicesAccordion } from "@/sections/shared/services-accordion";
import { Process } from "@/sections/shared/process";
import { Pricing } from "@/sections/shared/pricing";
import { Faq } from "@/sections/shared/faq";
import { CtaBanner } from "@/sections/shared/cta-banner";
import { TransitionLink } from "@/components/layout/transition-link";
import { services, deliverables, serviceFaqs } from "@/data/content";
import { getProject, small } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Services", description: "Product (UI/UX) design, website design, mobile apps, design systems, UX audits and dashboards — fixed-price or monthly, with developer-ready handoff." };

const dIcons = [FileSearch, Workflow, MonitorSmartphone, Component, MousePointerClick, FileCode2];
const showcase = ["techreion", "vibora", "jets-tribeca"].map((s) => getProject(s)!);

export default function ServicesPage() {
  return (
    <>
      <section data-nav="dark" className="relative isolate overflow-hidden bg-ink-850 pb-20 pt-36 text-ondark lg:pt-44">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/svc-hero.webp" alt="" className="absolute inset-0 -z-10 size-full object-cover object-right animate-[float_10s_ease-in-out_infinite]" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-850/95 via-ink-850/40 to-ink-850/0" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink-850 to-transparent" />
        <div className="wrap">
          <SectionLabel dark>Services</SectionLabel>
          <div className="mt-7 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <Lines as="h1" className="text-[clamp(44px,5.3vw,80px)] font-semibold leading-none tracking-[-0.045em] text-white" accentClass="text-accent" lines={["Design that moves", { text: "your product forward.", accent: true }]} />
            <div data-reveal="" className="flex max-w-[380px] shrink-0 flex-col gap-6 rounded-[24px] border border-white/10 bg-ink-850/70 p-7 backdrop-blur-md">
              <p className="t-body-l text-white/80">From a single landing page to a full SaaS product — research, UX, UI and design systems, delivered with developer-ready files.</p>
              <div><Button href={site.call}>Book a 20-min call</Button></div>
            </div>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3" data-reveal="">
            {["Response within 24h", "Fixed-price or monthly", "Figma + Dev Mode handoff", "NDA friendly"].map((t) => (
              <li key={t} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur"><Check className="size-4 text-accent" /> {t}</li>
            ))}
          </ul>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {showcase.map((p) => (
              <TransitionLink key={p.slug} href={`/work/${p.slug}`} data-cursor="View" className="group" data-reveal="">
                <div className="overflow-hidden rounded-[20px] border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={small(p.cover)} loading="lazy" alt="" className="aspect-[1920/1362] w-full object-cover object-top transition-transform [transition-duration:1.2s] group-hover:scale-105" />
                </div>
                <p className="mt-3 text-xs text-ondark-muted">{p.type} · {p.title}</p>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <section data-nav="dark" className="section bg-ink-900 text-ondark">
        <div className="wrap">
          <SectionHead dark size="h2" label="What I do" title="Six ways I can help" intro="Pick one, or combine them. Most projects start with UX and grow into a full product design engagement." />
          <ServicesAccordion items={services} />
        </div>
      </section>

      <section data-nav="dark" className="section bg-gradient-to-b from-ink-900 to-forest-800/80 text-ondark">
        <div className="wrap">
          <SectionHead dark size="h2" label="What you get" title="Everything your team needs" accent="to build" intro="No loose screens. Every project ends with organised, documented files your developers will thank you for." />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((d, i) => {
              const Icon = dIcons[i];
              return (
                <div key={d.title} data-reveal="" data-spot="" className="spot group flex gap-4 rounded-[20px] border border-line-dark bg-white/[0.03] p-6 transition-colors hover:border-accent/40">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent shadow-[0_0_24px_rgba(52,210,123,.25)] transition-transform duration-500 group-hover:scale-110"><Icon className="size-5" /></span>
                  <div>
                    <h3 className="font-semibold">{d.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ondark-muted">{d.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Process label="How it works" title="A simple, proven process" accent="" intro="Clear steps, weekly check-ins and no surprises on scope or timeline." />
      <div id="plans"><Pricing label="Ways to work" /></div>
      <Faq items={serviceFaqs} title={["Questions", "before", "we start?"]} intro="Can’t find your answer? Send a quick message on WhatsApp or email." card={false} />
      <CtaBanner title="Not sure which service" accent="fits?" body="Book a free 20-minute call and we’ll figure it out together." img="/img/bg-services-cta.webp" button="Book a free call" href={site.call} />
    </>
  );
}
