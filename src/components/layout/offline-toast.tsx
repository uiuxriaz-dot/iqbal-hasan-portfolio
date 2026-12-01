"use client";

import { useEffect, useState } from "react";
import { WifiOff, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small toast that appears when the connection drops, and confirms when it's back. */
export function OfflineToast() {
  const [state, setState] = useState<"online" | "offline" | "back">("online");
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const off = () => setState("offline");
    const on = () => {
      setState("back");
      t = setTimeout(() => setState("online"), 2500);
    };
    addEventListener("offline", off);
    addEventListener("online", on);
    return () => {
      removeEventListener("offline", off);
      removeEventListener("online", on);
      clearTimeout(t);
    };
  }, []);
  return (
    <div role="status" aria-live="polite" className={cn("fixed bottom-6 left-1/2 z-[150] flex -translate-x-1/2 items-center gap-3 rounded-full px-5 py-3 text-sm font-medium shadow-2xl transition-all duration-500", state === "online" ? "pointer-events-none translate-y-24 opacity-0" : "translate-y-0 opacity-100", state === "back" ? "bg-accent text-ink-950" : "bg-ink-950 text-ondark")}>
      {state === "back" ? <Wifi className="size-4" /> : <WifiOff className="size-4 text-accent" />}
      {state === "back" ? "You’re back online." : "You’re offline. Some images may not load."}
    </div>
  );
}
