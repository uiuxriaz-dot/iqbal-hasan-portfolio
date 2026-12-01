"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

/** Figma "Newsletter": no backend yet, so subscribing opens a pre-filled email. */
export function Newsletter() {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Subscribe me to the design notes")}&body=${encodeURIComponent(`Please add ${email} to your monthly design note.`)}`;
    setDone(true);
  };
  return (
    <section data-nav="light" className="bg-paper py-20 lg:py-24">
      <div className="wrap">
        <div data-reveal="" className="relative isolate overflow-hidden rounded-[32px] bg-ink-950 px-8 py-14 text-ondark lg:px-16 lg:py-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/bg-newsletter.webp" alt="" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-right opacity-60 lg:w-[65%] lg:opacity-100" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-transparent" />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[520px]">
              <h2 className="t-h2">Get one useful <span className="text-accent">design note</span> a month</h2>
              <p className="mt-4 text-[15px] text-ondark-muted">No spam. Just practical UX and product lessons, straight to your inbox.</p>
            </div>
            {done ? (
              <p role="status" className="flex items-center gap-2 rounded-full bg-accent/15 px-5 py-3 text-sm font-medium text-accent"><Check className="size-4" /> Thanks! Your email app opened — press send and you’re in.</p>
            ) : (
              <form onSubmit={submit} className="flex w-full max-w-[440px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] p-1.5 pl-5 backdrop-blur">
                <label htmlFor="nl" className="sr-only">Email</label>
                <input id="nl" name="email" type="email" required placeholder="you@company.com" className="min-w-0 flex-1 bg-transparent text-sm text-ondark outline-none placeholder:text-ondark-muted" />
                <Button type="submit">Subscribe</Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
