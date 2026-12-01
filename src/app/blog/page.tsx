import type { Metadata } from "next";
import { SectionHead } from "@/components/ui/section-head";
import { Button } from "@/components/ui/button";
import { BlogList } from "@/sections/shared/blog-list";
import { Newsletter } from "@/sections/shared/newsletter";
import { posts } from "@/data/posts";

export const metadata: Metadata = { title: "Blog", description: "Practical lessons from real projects — UX, UI, design systems and working with founders." };

export default function BlogPage() {
  const f = posts[0];
  return (
    <>
      <section data-nav="light" className="bg-paper pb-20 pt-36 lg:pt-44">
        <div className="wrap">
          <SectionHead as="h1" label="Journal" title="Notes on design," accent="product & craft." intro="Practical lessons from real projects — UX, UI, design systems and working with founders." />
          <article data-reveal="" className="group mt-14 grid overflow-hidden rounded-[28px] bg-ink-900 text-ondark lg:grid-cols-[1.1fr_1fr]">
            <div data-im="" className="relative min-h-[280px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-par="" src={f.img} alt="" className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-5 p-8 lg:p-14">
              <p className="flex items-center gap-3 text-xs text-ondark-muted"><span className="rounded-full bg-accent/15 px-3 py-1 font-medium text-accent">Featured</span>{f.cat} · {f.read}</p>
              <h2 className="text-[clamp(28px,2.8vw,40px)] font-semibold leading-tight tracking-[-0.03em]">{f.title}</h2>
              <p className="text-[15px] leading-relaxed text-ondark-muted">{f.ex}</p>
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/avatar.webp" alt="" className="size-9 rounded-full object-cover" />
                <span className="text-sm"><span className="block font-semibold">Iqbal Hasan</span><span className="text-xs text-ondark-muted">{f.date}</span></span>
              </div>
              <div><Button href={`/blog/${f.id}`}>Read article</Button></div>
            </div>
          </article>
          <div className="mt-20"><BlogList /></div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
