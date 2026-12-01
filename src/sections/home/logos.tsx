import { Marquee } from "@/components/ui/marquee";

/** Figma "Trusted By": two client-logo rows sliding in opposite directions. */
export function Logos() {
  return (
    <section data-nav="light" aria-label="Clients" className="border-b border-line bg-white py-12 lg:py-16">
      <p className="wrap text-center text-[13px] text-body" data-reveal="">
        Trusted by teams. Chosen for thoughtful design.
      </p>
      <div className="mt-8 flex flex-col gap-6">
        <Marquee duration={90} repeat={3}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logos-row1.webp" alt="Client logos: Play Tennis, Plant Zone, Prophetic Pathway, Quick Studio, Yolo Heat, Wellness" className="h-[42px] w-auto max-w-none pr-12 grayscale transition duration-500 hover:grayscale-0 lg:h-[52px]" />
        </Marquee>
        <Marquee duration={100} reverse repeat={3}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logos-row2.webp" alt="Client logos: AeroBloom, AdaptFit, Mojo Blend, Synq, Vibe, Veraluna, Arcturus" className="h-[42px] w-auto max-w-none pr-12 grayscale transition duration-500 hover:grayscale-0 lg:h-[56px]" />
        </Marquee>
      </div>
      <p className="wrap mt-8 text-center text-xs text-muted">A selection of client work and independent product design studies.</p>
    </section>
  );
}
