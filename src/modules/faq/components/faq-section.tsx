import Image from "next/image";
import { images } from "@/shared/assets/images";
import { ArrowUpRight } from "@/shared/components/icons";
import { Heading } from "@/shared/components/heading";
import { Section } from "@/shared/components/section";
import { Tag } from "@/shared/components/tag";
import { Button } from "@/shared/ui/button";
import { TransitionLink } from "@/modules/shell/transition-link";
import { FaqList } from "./faq-list";

interface FaqSectionProps {
  id: string;
  pal?: "light" | "soft";
  lines: string[];
  tag?: string;
}

/** Sticky intro + "still figuring out the brief?" card on the left, accordion on the right. */
export function FaqSection({ id, pal = "soft", lines, tag }: FaqSectionProps) {
  return (
    <Section pal={pal} aria-labelledby={id}>
      <div className="faq-layout">
        <aside className="faq-aside">
          {tag && <Tag>{tag}</Tag>}
          <Heading id={id} lines={lines} className="text-[clamp(36px,4.6vw,68px)]" />
          <p data-reveal="" className="faq-aside-copy">
            Clear answers on scope, process, timelines and what happens after we ship.
          </p>
          <div data-reveal="" data-spot="" className="faq-cta">
            <div className="faq-cta-person">
              <Image src={images.card} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
              <div>
                <b>Iqbal Hasan</b>
                <span>UI/UX Designer</span>
              </div>
            </div>
            <p>Still figuring out the brief? That’s a valid starting point.</p>
            <Button asChild data-mag="">
              <TransitionLink href="/contact">
                Start a conversation <ArrowUpRight />
              </TransitionLink>
            </Button>
          </div>
        </aside>
        <FaqList className="mt-0" />
      </div>
    </Section>
  );
}
