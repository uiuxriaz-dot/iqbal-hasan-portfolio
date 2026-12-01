import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects, getProject, caseCopy } from "@/data/projects";
import { TransitionLink } from "@/components/layout/transition-link";
import { SectionLabel } from "@/components/ui/section-label";
import { Lines } from "@/components/ui/lines";
import { Button } from "@/components/ui/button";
import { KeyVisual } from "@/sections/case/key-visual";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: `${p.title} — ${p.sub}`, description: p.summary, openGraph: { images: [p.cover] } };
}

/** "// LABEL" overline used across the Wolf Pixel-style template. */
function Kicker({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <SectionLabel dark={dark}>{`// ${children}`}</SectionLabel>;
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const c = caseCopy(p);
  const i = projects.indexOf(p);
  const lead = p.gallery.length >= 3 ? p.gallery[0] : undefined;
  const screens = lead ? p.gallery.slice(1) : p.gallery;
  const more = [1, 2, 3].map((k) => projects[(i + k) % projects.length]);
  const meta = [
    ["Client", c.client],
    ["Sector", c.sector],
    ["Scope", c.scope],
  ];

  return (
    <article>
      {/* Hero */}
      <header data-nav="dark" className="relative overflow-hidden bg-[radial-gradient(90%_60%_at_50%_0%,#0b3420,#06180f_70%)] pb-20 pt-32 text-ondark lg:pb-28 lg:pt-40">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-ondark-muted" data-reveal="">
            <TransitionLink href="/work" className="transition-colors hover:text-ondark">Work</TransitionLink>
            <span>/</span>
            <span>Case study</span>
            <span>/</span>
            <span className="font-medium text-ondark">{p.title}</span>
          </nav>
          <div className="mt-6"><Kicker dark>{c.kicker}</Kicker></div>
          <h1 className="mt-6 max-w-[1100px] text-[clamp(38px,5.2vw,76px)] font-semibold leading-[1.05] tracking-[-0.04em]">
            {c.headline.split(/(?<=—)\s/).map((l, k) => (
              <span key={k} className="line-mask"><span data-line="">{l}</span></span>
            ))}
          </h1>
          <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-ondark-muted" data-reveal="">{p.summary}</p>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line-dark pt-6 lg:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} data-reveal="">
                <dt className="t-overline text-[11px] text-accent">{`// ${k}`}</dt>
                <dd className="mt-2 text-sm font-medium text-ondark">{v}</dd>
              </div>
            ))}
            <div data-reveal="">
              <dt className="t-overline text-[11px] text-accent">{`// ${p.live ? "Live" : "Status"}`}</dt>
              <dd className="mt-2 text-sm font-medium text-ondark">{c.liveLabel}</dd>
              {p.live && <div className="mt-4"><Button href={p.live}>Visit live site</Button></div>}
            </div>
          </dl>
          <div className="mt-14 lg:mt-16">
            <KeyVisual src={p.cover} alt={`${p.title} — ${p.sub}`} />
          </div>
        </div>
      </header>

      {/* Overview */}
      <section data-nav="light" className="section bg-paper">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div className="flex flex-col gap-6">
              <Kicker>Project overview</Kicker>
              <Lines className="t-h3 text-heading" lines={[c.overviewTitle]} />
            </div>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-body" data-reveal="">
              {c.overviewText.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          {lead && (
            <figure className="mt-16">
              <div data-im="" className="overflow-hidden rounded-[28px] bg-ink-900 p-3 lg:p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lead.src} alt={lead.caption} className="block h-auto w-full rounded-[20px]" loading="lazy" />
              </div>
            </figure>
          )}

          {/* Challenge */}
          <div className="mt-24 grid gap-10 lg:mt-32 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div className="flex flex-col gap-6">
              <Kicker>The challenge</Kicker>
              <Lines className="t-h3 text-heading" lines={[c.challengeTitle]} />
            </div>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-body" data-reveal="">
              {c.challengeText.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>

          {/* Approach */}
          <div className="mt-24 lg:mt-32">
            <Kicker>Our approach</Kicker>
            <Lines className="t-display mt-6 text-heading" lines={["How I solved it"]} />
            <p className="mt-4 text-[15px] text-body" data-reveal="">{c.steps.length === 4 ? "Four moves" : "The moves"} that shaped the final design.</p>
            <ol className="mt-12 border-t border-line">
              {c.steps.map((s, k) => (
                <li key={s.title} data-reveal="" className="group grid gap-4 border-b border-line py-10 md:grid-cols-[200px_1fr] lg:py-14">
                  <span className="text-[clamp(48px,5vw,72px)] font-semibold leading-none tracking-[-0.04em] text-accent transition-transform duration-700 group-hover:translate-x-2">{String(k + 1).padStart(2, "0")}</span>
                  <div className="max-w-[620px]">
                    <h3 className="t-h4 text-heading">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-body">{s.body}</p>
                    {s.points && (
                      <ul className="mt-5 flex flex-col gap-2.5">
                        {s.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-3 text-sm text-heading"><span className="h-px w-4 bg-accent-600" /> {pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Selected screens */}
      <section data-nav="dark" className="section bg-ink-900 text-ondark">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-6">
              <Kicker dark>Selected screens</Kicker>
              <Lines className="t-h2 max-w-[640px] text-ondark" lines={[`Inside ${p.title}`]} />
            </div>
            <p className="text-sm text-ondark-muted" data-reveal="">{screens.length} boards · {p.platform.toLowerCase()}</p>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {screens.map((g, k, arr) => (
              <figure key={g.src} className={cn("flex flex-col", (k === 0 || (k === arr.length - 1 && k % 2 === 1)) && "md:col-span-2")}>
                <div data-im="" data-cursor="Look" className="group flex flex-1 items-center overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-3 lg:p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.caption} className="block h-auto w-full rounded-[16px] transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.02]" loading="lazy" />
                </div>
                <figcaption className="mt-4 text-sm text-ondark-muted" data-reveal="">
                  <span className="text-accent">{String(k + 1).padStart(2, "0")}</span> — {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Result */}
      <section data-nav="light" className="section bg-paper">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div className="flex flex-col gap-6">
              <Kicker>The result</Kicker>
              <Lines className="t-h3 text-heading" lines={[c.resultTitle]} />
            </div>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-body" data-reveal="">
              {c.resultText.map((t) => <p key={t}>{t}</p>)}
              {p.quote && <blockquote className="border-l-2 border-accent pl-5 text-lg font-medium text-forest-700">“{p.quote.text}”</blockquote>}
            </div>
          </div>
          {p.outcome && (
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {p.outcome.stats.map((s) => (
                <div key={s.label} data-reveal="" data-spot="" className="spot rounded-[20px] border border-line bg-white p-7">
                  <p className="text-[clamp(44px,4.4vw,64px)] font-semibold leading-none tracking-[-0.04em] text-heading">
                    <span data-count={s.value} data-sfx={s.suffix ?? ""}>{s.value}{s.suffix}</span>
                  </p>
                  <p className="mt-3 text-sm text-body">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Next case studies */}
          <div className="mt-24 lg:mt-32">
            <Kicker>Next case studies</Kicker>
            <div className="mt-6 flex items-end justify-between gap-6">
              <Lines className="t-h2 text-heading" lines={["More work like this"]} />
              <div data-reveal=""><Button href="/work" variant="outline-light">See all work</Button></div>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {more.map((m) => (
                <TransitionLink key={m.slug} href={`/work/${m.slug}`} data-cursor="View" className="group block" data-reveal="">
                  <div className="overflow-hidden rounded-[20px]" style={{ background: m.bg }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.cover} alt="" className="aspect-[16/11] w-full object-cover object-top transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-105" loading="lazy" />
                  </div>
                  <span className="mt-4 inline-block rounded-full bg-mint-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[.08em] text-forest-700">{m.eyebrow}</span>
                  <h3 className="mt-3 flex items-center justify-between text-xl font-semibold tracking-[-0.02em] text-heading">
                    {m.title} <ArrowUpRight className="size-5 opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{m.summary}</p>
                </TransitionLink>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
