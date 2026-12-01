import { Mark } from "@/components/layout/logo";

/** Route loading state: the mark breathing over a skeleton of the next page. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="min-h-[100svh] bg-paper pt-36">
      <div className="wrap">
        <div className="flex items-center gap-4">
          <Mark className="size-10 animate-pulse" />
          <span className="text-sm font-medium text-muted">Loading…</span>
        </div>
        <div className="mt-10 h-16 w-3/4 animate-shimmer rounded-2xl bg-[linear-gradient(90deg,#e5f1e9_25%,#f6f8f5_50%,#e5f1e9_75%)] bg-[length:200%_100%]" />
        <div className="mt-4 h-16 w-1/2 animate-shimmer rounded-2xl bg-[linear-gradient(90deg,#e5f1e9_25%,#f6f8f5_50%,#e5f1e9_75%)] bg-[length:200%_100%]" />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i} className="aspect-[704/448] animate-shimmer rounded-[28px] bg-[linear-gradient(90deg,#e5f1e9_25%,#f6f8f5_50%,#e5f1e9_75%)] bg-[length:200%_100%]" />
          ))}
        </div>
      </div>
    </div>
  );
}
