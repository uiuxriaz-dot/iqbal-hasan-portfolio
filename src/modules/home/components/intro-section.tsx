import { ArrowUpRight } from "@/shared/components/icons";
import { Section } from "@/shared/components/section";
import { Stats } from "@/shared/components/stats";
import { Tag } from "@/shared/components/tag";
import { Button } from "@/shared/ui/button";
import { ScrollFillText } from "@/modules/motion/scroll-fill-text";
import { TransitionLink } from "@/modules/shell/transition-link";

export function IntroSection() {
  return (
    <Section pal="light" aria-labelledby="ab">
      <Tag>About me</Tag>
      <h2 id="ab" className="sr-only">
        About me
      </h2>
      <ScrollFillText
        className="max-w-[1150px] text-[clamp(28px,4.2vw,64px)] font-semibold leading-[1.2] tracking-[-.035em]"
        segments={[
          { text: "I design and build" },
          { text: "clear, accessible", underline: true },
          { text: "digital products that feel easy to use. From the first user flow to a polished, consistent interface." },
        ]}
      />
      <Stats />
      <div className="mt-14">
        <Button asChild variant="dark" data-mag="" data-reveal="">
          <TransitionLink href="/about">
            More about me <ArrowUpRight />
          </TransitionLink>
        </Button>
      </div>
    </Section>
  );
}
