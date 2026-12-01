import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/layout/transition-link";
import type { Post } from "@/data/posts";

export function BlogCard({ p }: { p: Post }) {
  return (
    <TransitionLink href={`/blog/${p.id}`} data-cursor="Read" className="group block">
      <div className="overflow-hidden rounded-[20px] bg-ink-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt="" className="aspect-[16/10] w-full object-cover object-top transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-105" loading="lazy" />
      </div>
      <p className="mt-5 flex items-center gap-3 text-xs text-muted">
        <span className="rounded-full bg-mint-100 px-3 py-1 font-medium text-forest-700">{p.cat}</span>
        {p.read} · {p.date}
      </p>
      <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-heading transition-colors group-hover:text-accent-600">{p.title}</h3>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-heading">
        Read more <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
      </span>
    </TransitionLink>
  );
}
