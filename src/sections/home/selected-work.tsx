import { SectionHead } from "@/components/ui/section-head";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/sections/shared/project-card";
import { projects } from "@/data/projects";

const picks = ["techreion", "zeetech-studio", "vibora", "duskara", "oxton", "barton-s-bake-shop"];

export function SelectedWork() {
  const list = picks.map((s) => projects.find((p) => p.slug === s)!);
  return (
    <section data-nav="light" className="section bg-paper">
      <div className="wrap">
        <SectionHead label="Selected work" title="Selected work." accent="Thoughtfully designed." aside={<div data-reveal=""><Button href="/work" variant="outline-light">See all work</Button></div>} />
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} p={p} className={i % 2 ? "md:mt-24" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
