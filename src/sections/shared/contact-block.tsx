"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, AtSign, CalendarDays, Globe, Mail, Star, User, CircleCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";
import { site } from "@/data/site";
import { budgets, interests } from "@/data/content";
import { cn } from "@/lib/utils";

function Chips({ name, items, value, onChange }: { name: string; items: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {items.map((it) => (
        <button
          key={it}
          type="button"
          role="radio"
          aria-checked={value === it}
          onClick={() => onChange(it)}
          className={cn(
            "rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 active:scale-95",
            value === it ? "border-accent bg-accent text-ink-950" : "border-line bg-white text-heading hover:border-accent-600",
          )}
        >
          {it}
        </button>
      ))}
    </div>
  );
}

const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-heading outline-none transition placeholder:text-muted/70 focus:border-accent-600 focus:ring-4 focus:ring-accent/15";

/** Figma "Contact": brief card with direct options + the project inquiry form. */
export function ContactBlock({ heading = true }: { heading?: boolean }) {
  const [interest, setInterest] = useState(interests[1]);
  const [budget, setBudget] = useState(budgets[1]);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<Record<string, boolean>>({});

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const errors = { name: !v("name"), email: !/^\S+@\S+\.\S+$/.test(v("email")), details: !v("details") };
    setErr(errors);
    if (Object.values(errors).some(Boolean)) return;
    const body = [`Hi Iqbal,`, ``, v("details"), ``, `— ${v("name")}`, `Email: ${v("email")}`, v("whatsapp") && `WhatsApp: ${v("whatsapp")}`, v("website") && `Website: ${v("website")}`, `Interested in: ${interest}`, `Budget: ${budget}`].filter(Boolean).join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project inquiry — ${interest}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section data-nav="light" id="start" className="section bg-paper">
      <div className="wrap">
        {heading && <SectionHead stack label="Start a project" title="Tell me what you're building." accent="A few useful details are enough." intro="I use this context to understand the problem before suggesting scope, timeline or the right next step." />}
        <div className={cn("grid gap-6 lg:grid-cols-[1fr_1.15fr]", heading && "mt-14 lg:mt-16")}>
          {/* brief card */}
          <aside data-reveal="" className="flex flex-col overflow-hidden rounded-[28px] bg-ink-900 text-ondark">
            <div className="relative aspect-[460/330] overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#3b2a6b,#140d24)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/about-portrait.webp" alt="Iqbal Hasan" className="absolute inset-0 size-full object-cover object-[50%_25%]" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-heading">
                <span className="size-2 animate-pulse rounded-full bg-accent-500" /> Booking Jan 2027 · 2 slots left
              </span>
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink-950/60 px-3 py-1.5 text-xs font-medium backdrop-blur">
                <Star className="size-3.5 fill-accent text-accent" /> 4.9/5 rating
              </span>
              <div className="absolute inset-x-6 bottom-6">
                <p className="text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.03em]">Hi, I’m Iqbal.</p>
                <p className="mt-2 max-w-[380px] text-sm leading-relaxed text-ondark-muted">I read every brief myself and reply within 24 hours — usually with a few smart questions.</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-6">
              <p className="t-overline mb-2 text-[11px] text-accent">Prefer to talk directly?</p>
              {[
                { icon: <Mail className="size-5" />, k: "Email", v: site.email, href: `mailto:${site.email}` },
                { icon: <WhatsAppIcon className="size-5" />, k: "WhatsApp", v: "Chat with me now", href: site.whatsapp, hot: true },
                { icon: <CalendarDays className="size-5" />, k: "Book a call", v: "20-min intro on Google Meet", href: site.call },
              ].map((c) => (
                <a key={c.k} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 border-b border-line-dark py-3.5 last:border-0">
                  <span className={cn("grid size-11 place-items-center rounded-xl border transition-colors", c.hot ? "border-accent bg-accent text-ink-950" : "border-line-dark text-accent group-hover:bg-white/5")}>{c.icon}</span>
                  <span className="flex-1">
                    <span className="block text-xs text-ondark-muted">{c.k}</span>
                    <span className="text-sm font-semibold">{c.v}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-ondark-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                </a>
              ))}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["24h", "Avg. reply"],
                  ["150+", "Projects"],
                  ["4.9/5", "Client rating"],
                ].map(([a, b]) => (
                  <div key={b} className="rounded-xl border border-line-dark bg-white/[0.03] p-3">
                    <p className="text-lg font-semibold">{a}</p>
                    <p className="text-[11px] text-ondark-muted">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* form */}
          <div data-reveal="" className="relative overflow-hidden rounded-[28px] border border-line bg-white p-6 lg:p-10">
            {sent ? (
              <div role="status" className="flex min-h-[560px] flex-col items-center justify-center gap-6 text-center">
                <span className="relative grid size-24 place-items-center rounded-full bg-mint-50">
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
                  <CircleCheck className="size-12 text-accent-600" />
                </span>
                <h3 className="t-h3 text-heading">Your inquiry is ready to send.</h3>
                <p className="max-w-[400px] text-[15px] leading-relaxed text-body">
                  Your email app opened with everything filled in — just press send. I reply within 24 hours. If nothing opened, write to{" "}
                  <a className="font-semibold text-accent-600 underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button href={site.whatsapp}>Message on WhatsApp</Button>
                  <button type="button" onClick={() => setSent(false)} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-heading transition hover:bg-paper">
                    <RotateCcw className="size-4" /> Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-6">
                <div>
                  <h3 className="t-h5 text-heading">Project inquiry</h3>
                  <p className="mt-1 text-sm text-muted">Takes about 2 minutes. Fields marked * are required.</p>
                </div>
                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-3 text-sm font-semibold text-heading">I’m interested in *</legend>
                  <Chips name="I'm interested in" items={interests} value={interest} onChange={setInterest} />
                </fieldset>
                <label className="flex flex-col gap-2 text-sm font-semibold text-heading">
                  <span>Company website <span className="font-normal text-muted">(Optional)</span></span>
                  <span className="relative">
                    <Globe className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
                    <input name="website" className={cn(input, "pl-11")} placeholder="yourcompany.com" />
                  </span>
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-semibold text-heading">
                    Full name *
                    <span className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
                      <input name="name" autoComplete="name" aria-invalid={err.name} className={cn(input, "pl-11", err.name && "border-red-400")} placeholder="e.g. Alex Morgan" />
                    </span>
                    {err.name && <span className="text-xs font-normal text-red-500">Please add your name.</span>}
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-semibold text-heading">
                    Email *
                    <span className="relative">
                      <AtSign className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
                      <input name="email" type="email" autoComplete="email" aria-invalid={err.email} className={cn(input, "pl-11", err.email && "border-red-400")} placeholder="you@company.com" />
                    </span>
                    {err.email && <span className="text-xs font-normal text-red-500">Please add a valid email.</span>}
                  </label>
                </div>
                <label className="flex flex-col gap-2 text-sm font-semibold text-heading">
                  <span>WhatsApp number <span className="font-normal text-muted">(Optional)</span></span>
                  <span className="relative">
                    <WhatsAppIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
                    <input name="whatsapp" type="tel" autoComplete="tel" className={cn(input, "pl-11")} placeholder="+1 (555) 000-0000" />
                  </span>
                </label>
                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-3 text-sm font-semibold text-heading">Project budget</legend>
                  <Chips name="Project budget" items={budgets} value={budget} onChange={setBudget} />
                </fieldset>
                <label className="flex flex-col gap-2 text-sm font-semibold text-heading">
                  Project details *
                  <textarea name="details" rows={5} aria-invalid={err.details} className={cn(input, "resize-none", err.details && "border-red-400")} placeholder="What exists today, what is getting in the way, and what should change?" />
                  {err.details && <span className="text-xs font-normal text-red-500">A few lines about the project help a lot.</span>}
                </label>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit">Send inquiry</Button>
                  <p className="text-xs text-muted">I reply within 24 hours and can sign an NDA on request.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
