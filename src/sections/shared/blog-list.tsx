"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { blogCats, posts } from "@/data/posts";
import { BlogCard } from "./blog-card";
import { cn } from "@/lib/utils";

/** Blog filters + search over the article list, with an empty state. */
export function BlogList() {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => posts.slice(1).filter((p) => (cat === "All" || p.cat === cat) && (p.title + p.ex).toLowerCase().includes(q.toLowerCase())), [cat, q]);
  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" data-reveal="">
        <div className="flex flex-wrap gap-2">
          {blogCats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={cn("rounded-full border px-4 py-2 text-[13px] font-medium transition-all active:scale-95", cat === c ? "border-forest-700 bg-forest-700 text-ondark" : "border-line bg-white text-heading hover:border-forest-700")}>
              {c}
            </button>
          ))}
        </div>
        <label className="relative w-full max-w-[300px]">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…" className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-accent-600 focus:ring-4 focus:ring-accent/15" />
        </label>
      </div>
      <div className="mt-16 flex items-end justify-between">
        <h2 className="t-h3 text-heading">Latest articles</h2>
        <span className="text-xs text-muted">Showing {list.length} of {posts.length - 1}</span>
      </div>
      {list.length ? (
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <BlogCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div role="status" className="mt-10 flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-line bg-white px-6 py-20 text-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-mint-100 text-forest-700"><Search className="size-7" /></span>
          <h3 className="t-h5 text-heading">No articles match that yet</h3>
          <p className="max-w-[360px] text-sm text-body">Try a different word or topic — or clear the filters to see everything.</p>
          <button onClick={() => { setCat("All"); setQ(""); }} className="mt-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-ondark transition hover:bg-forest-800">Clear filters</button>
        </div>
      )}
    </>
  );
}
