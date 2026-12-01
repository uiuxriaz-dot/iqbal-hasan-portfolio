"use client";

import { RotateCcw } from "lucide-react";
import { Fallback } from "@/sections/shared/fallback";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <Fallback code="500" title="Something broke on my side." body="Sorry about that. Try again — and if it keeps happening, tell me on WhatsApp or email and I’ll fix it fast.">
      <button onClick={reset} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-[#45e08a]">
        <RotateCcw className="size-4" /> Try again
      </button>
      <Button href="/" variant="outline-dark">Back to home</Button>
    </Fallback>
  );
}
