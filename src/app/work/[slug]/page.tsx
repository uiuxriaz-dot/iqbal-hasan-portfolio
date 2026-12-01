import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Globe } from "lucide-react";
import { projects, getProject, liveHost, small, srcSet } from "@/data/projects";
import { TransitionLink } from "@/components/layout/transition-link";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: `${p.title} — ${p.type}`, description: p.summary, openGraph: { images: [p.cover] } };
}

function Avatar({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/img/avatar.webp" alt="Iqbal Hasan" className={cn("rounded-full object-cover", className)} />;
}

/** Big, bold "Visit live site" button so a live link is the first thing people notice. */
function LiveButton({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor="Visit"
      className={cn("group inline-flex items-center gap-3 rounded-full bg-accent py-2 pl-5 pr-2 text-[15px] font-bold text-ink-950 shadow-[0_10px_30px_-10px_rgba(52,210,123,.8)] transition hover:bg-accent-500", className)}
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink-950/50" />
        <span className="relative inline-flex size-2.5 rounded-full bg-ink-950" />
      </span>
      Visit live site
      <span className="hidden font-semibold opacity-70 sm:inline">{liveHost(href)}</span>
      <span className="grid size-9 place-items-center rounded-full bg-ink-950 text-accent transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

/** Project details: title and author, then the cover, then the full description, then the final preview (or the full case study, edge to edge). */
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const more = [1, 2, 3, 4].map((k) => projects[(i + k) % projects.length]);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <article data-nav="light" className="bg-white pb-24 pt-32 lg:pt-40">
        {/* header */}
        <header className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted" data-reveal="">
            <TransitionLink href="/work" className="hover:text-heading">Work</TransitionLink>
            <span className="mx-2">/</span>
            <span className="text-heading">{p.title}</span>
          </nav>
          <h1 className="mt-5 max-w-[900px] text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.15] tracking-[-0.03em] text-heading" data-reveal="">
            {p.title} — {p.type}
          </h1>
          <p className="mt-3 max-w-[720px] text-[17px] leading-relaxed text-body" data-reveal="">{p.summary}</p>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between" data-reveal="">
            <div className="flex items-center gap-3">
              <Avatar className="size-12" />
              <div>
                <p className="text-[15px] font-semibold text-heading">Iqbal Hasan</p>
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <span className="size-1.5 rounded-full bg-accent-500" /> Available for work
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {p.live && <LiveButton href={p.live} />}
              <Button href="/contact" variant={p.live ? "outline-light" : "accent"}>Get in touch</Button>
            </div>
          </div>
        </header>

        {/* cover */}
        <div className="mx-auto mt-10 w-full max-w-[1200px] px-4 sm:px-6 lg:mt-12">
          <figure className="overflow-hidden rounded-[20px] bg-paper lg:rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.hero ?? p.cover} srcSet={srcSet(p.hero ?? p.cover)} sizes="(min-width: 1200px) 1200px, 100vw" alt={`${p.title} cover`} className="block h-auto w-full" fetchPriority="high" />
          </figure>
        </div>

        {/* description */}
        <section className="mx-auto mt-14 w-full max-w-[760px] px-4 sm:px-6 lg:mt-20" aria-label="About this project">
          {p.story ? (
            <div className="flex flex-col gap-10 text-[17px] leading-[1.8] text-body">
              <div className="flex flex-col gap-5" data-reveal="">
                <h2 className="text-[clamp(22px,2vw,28px)] font-semibold tracking-[-0.02em] text-heading">About the project</h2>
                {p.story.what.map((t) => <p key={t}>{t}</p>)}
              </div>
              <div className="grid gap-8 sm:grid-cols-2" data-reveal="">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[.14em] text-accent-600">Why it was made</h3>
                  <p className="mt-3">{p.story.why}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[.14em] text-accent-600">Who it&apos;s for</h3>
                  <p className="mt-3">{p.story.who}</p>
                </div>
              </div>
              <div data-reveal="">
                <h3 className="text-xs font-semibold uppercase tracking-[.14em] text-accent-600">{p.caseStudy ? "What the case study covers" : "What's inside the design"}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {p.story.inside.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-[15px] leading-relaxed text-heading">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/20 text-accent-600"><Check className="size-3" strokeWidth={3} /></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5 text-[17px] leading-[1.8] text-body" data-reveal="">
              {p.about.map((t) => <p key={t}>{t}</p>)}
            </div>
          )}

          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="group mt-10 flex items-center justify-between gap-4 rounded-2xl border-2 border-accent bg-accent/10 p-5 transition hover:bg-accent" data-reveal="">
              <span className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-ink-950 group-hover:bg-ink-950 group-hover:text-accent"><Globe className="size-5" /></span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[.14em] text-accent-600 group-hover:text-ink-950">Live website</span>
                  <span className="text-lg font-bold text-heading">{liveHost(p.live)}</span>
                </span>
              </span>
              <ArrowUpRight className="size-6 text-heading transition-transform duration-500 group-hover:rotate-45" />
            </a>
          )}

          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3" data-reveal="">
            {[
              ["Project", p.type],
              ["Industry", p.industry],
              ["What I did", p.services.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-semibold uppercase tracking-[.14em] text-muted">{k}</dt>
                <dd className="mt-2 text-[15px] font-medium text-heading">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-heading">{t}</li>
            ))}
          </ul>
        </section>

        {/* final preview */}
        {p.shots.length > 0 && (
          <section className="mx-auto mt-16 w-full max-w-[1200px] px-4 sm:px-6 lg:mt-24" aria-label={p.caseStudy ? "Full case study" : "Final preview"}>
            <h2 className="mb-6 flex items-center gap-4 text-xs font-semibold uppercase tracking-[.14em] text-muted lg:mb-8">
              {p.caseStudy ? "Full case study" : "Final preview"}
              <span className="h-px flex-1 bg-line" />
            </h2>
            {p.caseStudy ? (
              <div className="overflow-hidden rounded-[20px] bg-paper lg:rounded-[28px]">
                {p.shots.map((s) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s.src} src={s.src} srcSet={srcSet(s.src)} sizes="(min-width: 1200px) 1200px, 100vw" alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-6 lg:gap-8">
                {p.shots.map((s) => (
                  <figure key={s.src} className="overflow-hidden rounded-[20px] bg-paper lg:rounded-[28px]" data-reveal="">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} srcSet={srcSet(s.src)} sizes="(min-width: 1200px) 1200px, 100vw" alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                  </figure>
                ))}
              </div>
            )}
          </section>
        )}

        {/* author divider, like the end of a Dribbble shot */}
        <div className="mx-auto mt-20 flex w-full max-w-[1200px] items-center gap-6 px-4 sm:px-6" data-reveal="">
          <span className="h-px flex-1 bg-line" />
          <div className="flex flex-col items-center gap-3 text-center">
            <Avatar className="size-20 ring-4 ring-white" />
            <p className="text-xl font-semibold text-heading">Iqbal Hasan</p>
            <p className="text-sm text-muted">UI/UX & product designer · Dhaka, working worldwide</p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <Button href="/contact">Let&apos;s work together</Button>
              <Button href={site.call} variant="outline-light">Book a call</Button>
            </div>
          </div>
          <span className="h-px flex-1 bg-line" />
        </div>
      </article>

      {/* more work */}
      <section data-nav="light" className="border-t border-line bg-paper py-20 lg:py-24">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.02em] text-heading">More by Iqbal Hasan</h2>
            <TransitionLink href="/work" className="inline-flex items-center gap-1.5 text-sm font-semibold text-heading hover:text-accent-600">
              View all work <ArrowUpRight className="size-4" />
            </TransitionLink>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((m) => (
              <TransitionLink key={m.slug} href={`/work/${m.slug}`} data-cursor="View" className="group block" data-reveal="">
                <div className="overflow-hidden rounded-2xl border border-line bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={small(m.cover)} alt="" loading="lazy" className="aspect-[1920/1362] w-full object-cover object-top transition-transform [transition-duration:1.2s] group-hover:scale-105" />
                </div>
                <p className="mt-3 flex items-center justify-between gap-3 text-[15px] font-semibold text-heading">
                  {m.title}
                  {m.live && <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-950">Live</span>}
                </p>
                <p className="text-xs text-muted">{m.type}</p>
              </TransitionLink>
            ))}
          </div>
          <TransitionLink href={`/work/${next.slug}`} data-cursor="Next" className="group mt-14 flex items-center justify-between gap-6 border-t border-line pt-8">
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[.14em] text-muted">Next project</span>
              <span className="text-[clamp(28px,4vw,56px)] font-semibold tracking-[-0.03em] text-heading transition-colors group-hover:text-accent-600">{next.title}</span>
            </span>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink-950 text-accent transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-6" />
            </span>
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
