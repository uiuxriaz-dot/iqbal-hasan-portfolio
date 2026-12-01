import { Aurora } from "@/components/three/aurora";
import { Mark } from "@/components/layout/logo";

/** Shared layout for 404 / 500 / offline screens: big code, message and actions over the aurora shader. */
export function Fallback({ code, title, body, children }: { code: string; title: string; body: string; children?: React.ReactNode }) {
  return (
    <section data-nav="dark" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink-950 pb-20 pt-32 text-ondark">
      <Aurora className="absolute inset-0 -z-10 size-full opacity-70" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_50%,transparent,#06180f)]" />
      <div className="wrap flex flex-col items-center text-center">
        <Mark className="size-14 animate-float" />
        <p aria-hidden="true" className="mt-6 select-none font-display text-[clamp(140px,26vw,360px)] leading-[0.85] text-transparent [-webkit-text-stroke:1.5px_rgba(181,245,206,.55)]">{code}</p>
        <h1 className="t-h2 mt-4 max-w-[720px]">{title}</h1>
        <p className="t-body-l mt-4 max-w-[520px] text-ondark-muted">{body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
