import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { posts, getPost } from "@/data/posts";
import { TransitionLink } from "@/components/layout/transition-link";
import { BlogCard } from "@/sections/shared/blog-card";
import { Newsletter } from "@/sections/shared/newsletter";
import { ReadProgress } from "@/sections/shared/read-progress";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  return p ? { title: p.title, description: p.ex, openGraph: { images: [p.img] } } : {};
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.id !== p.id).slice(0, 3);
  return (
    <>
      <ReadProgress />
      <article data-nav="light" className="bg-paper pb-24 pt-36 lg:pt-44">
        <div className="mx-auto max-w-[800px] px-5 sm:px-8">
          <TransitionLink href="/blog" className="group inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-heading" data-reveal="">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" /> Journal
          </TransitionLink>
          <p className="mt-8 flex items-center gap-3 text-xs text-muted" data-reveal=""><span className="rounded-full bg-mint-100 px-3 py-1 font-medium text-forest-700">{p.cat}</span>{p.read} · {p.date}</p>
          <h1 className="mt-5 text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.08] tracking-[-0.04em] text-heading">
            <span className="line-mask"><span data-line="">{p.title}</span></span>
          </h1>
          <p className="t-body-l mt-6 text-body" data-reveal="">{p.ex}</p>
          <div className="mt-8 flex items-center gap-3 border-y border-line py-5" data-reveal="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/avatar.webp" alt="" className="size-10 rounded-full object-cover" />
            <span className="text-sm"><span className="block font-semibold text-heading">Iqbal Hasan</span><span className="text-xs text-muted">UI/UX Designer · Dhaka</span></span>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1100px] px-5 sm:px-8">
          <div data-im="" className="overflow-hidden rounded-[28px] bg-ink-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-par="" src={p.img} alt="" className="aspect-[16/8] w-full object-cover" />
          </div>
        </div>
        <div className="mx-auto mt-14 flex max-w-[720px] flex-col gap-5 px-5 text-[18px] leading-[1.8] text-body sm:px-8">
          {p.body.map((b, i) =>
            b.startsWith("## ") ? (
              <h2 key={i} className="t-h4 mt-6 text-heading">{b.slice(3)}</h2>
            ) : b.startsWith("- ") ? (
              <p key={i} className="flex gap-3 pl-1"><span className="mt-3 size-1.5 shrink-0 rounded-full bg-accent-600" />{b.slice(2)}</p>
            ) : (
              <p key={i}>{b}</p>
            ),
          )}
        </div>
        <div className="wrap mt-24">
          <h2 className="t-h3 text-heading">Keep reading</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {others.map((o) => <BlogCard key={o.id} p={o} />)}
          </div>
        </div>
      </article>
      <Newsletter />
    </>
  );
}
