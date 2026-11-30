"use client";

import { faqs } from "@/modules/faq/data/faqs";
import { cn } from "@/shared/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/shared/ui/accordion";

export function FaqList({ className }: { className?: string }) {
  return (
    <Accordion type="multiple" className={cn("mt-11 w-full rounded-[28px] border border-[#0e0e0d1a] bg-white px-[clamp(20px,4vw,64px)] py-[clamp(6px,1.5vw,18px)]", className)}>
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} data-reveal="">
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
