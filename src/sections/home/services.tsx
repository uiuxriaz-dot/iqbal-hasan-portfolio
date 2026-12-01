import { SectionHead } from "@/components/ui/section-head";
import { ServicesAccordion } from "@/sections/shared/services-accordion";
import { homeServices } from "@/data/content";

export function HomeServices() {
  return (
    <section data-nav="dark" className="section relative overflow-hidden bg-ink-900 text-ondark">
      <div className="wrap">
        <SectionHead dark label="What I do" title="Services that move" accent="your product forward." intro="From a single screen to a complete product, I help you make the next design decision with confidence." />
        <ServicesAccordion items={homeServices} />
      </div>
    </section>
  );
}
