"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Lines } from "@/components/ui/lines";
import { SectionLabel } from "@/components/ui/section-label";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

type Item = { q: string; a: string };

/** Figma "FAQ": accordion on the right, a short note (or brief card) on the left. */
export function Faq({ items, title = ["Your questions,", "answered."], intro = "Clear answers on scope, process, timelines and what happens after we ship.", card = true }: { items: Item[]; title?: string[]; intro?: string; card?: boolean }) {
  return (
    <section data-nav="light" className="section bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <SectionLabel>FAQ</SectionLabel>
          <Lines className="t-display text-heading" lines={title} />
          <p className="max-w-[360px] text-[15px] leading-relaxed text-body" data-reveal="">{intro}</p>
          {card && (
            <div data-reveal="" className="mt-4 flex max-w-[400px] flex-col gap-5 rounded-[24px] bg-ink-900 p-6 text-ondark">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/avatar.webp" alt="" className="size-10 rounded-full border-2 border-accent object-cover" />
                <span>
                  <span className="block text-sm font-semibold">Iqbal Hasan</span>
                  <span className="text-xs text-ondark-muted">UI/UX Designer</span>
                </span>
              </div>
              <p className="text-lg font-medium leading-snug">Still figuring out the brief? That’s a valid starting point.</p>
              <div>
                <Button href={site.whatsapp}>Start a conversation</Button>
              </div>
            </div>
          )}
        </div>
        <Accordion.Root type="single" collapsible defaultValue="0" className="flex flex-col gap-3 self-start rounded-[24px] border border-line bg-paper p-3" data-reveal="">
          {items.map((f, i) => (
            <Accordion.Item key={f.q} value={String(i)} className="group overflow-hidden rounded-2xl bg-white transition-shadow data-[state=open]:shadow-[0_10px_30px_-15px_rgba(6,24,15,.2)]">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-heading transition-colors hover:text-accent-600">
                  {f.q}
                  <Plus className="size-4 shrink-0 text-muted transition-transform duration-500 group-data-[state=open]:rotate-45 group-data-[state=open]:text-accent-600" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-body data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="px-5 pb-5">{f.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
