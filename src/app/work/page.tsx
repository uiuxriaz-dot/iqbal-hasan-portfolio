import type { Metadata } from "next";
import { SectionHead } from "@/components/ui/section-head";
import { WorkBrowser } from "@/sections/work/work-browser";
import { PlansStrip } from "@/sections/shared/plans-strip";

export const metadata: Metadata = { title: "Work", description: "Websites, mobile apps, dashboards and product design by Iqbal Hasan — 25 projects, each with a full case study." };

export default function WorkPage() {
  return (
    <>
      <section data-nav="light" className="bg-paper pb-24 pt-36 lg:pb-32 lg:pt-44">
        <div className="wrap">
          <SectionHead as="h1" label="Work" title="Selected work," accent="shipped with care." intro="Product, web and mobile design for startups and growing teams — each project starts with a real problem and ends with a clear, usable interface." />
          <div className="mt-10">
            <WorkBrowser />
          </div>
        </div>
      </section>
      <PlansStrip />
    </>
  );
}
