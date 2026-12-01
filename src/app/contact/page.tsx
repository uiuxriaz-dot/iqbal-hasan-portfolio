import type { Metadata } from "next";
import { SectionHead } from "@/components/ui/section-head";
import { ContactBlock } from "@/sections/shared/contact-block";
import { PlansStrip } from "@/sections/shared/plans-strip";

export const metadata: Metadata = { title: "Contact", description: "Tell Iqbal Hasan about your product. Replies within 24 hours by email or WhatsApp — booking projects for January 2027." };

export default function ContactPage() {
  return (
    <>
      <section data-nav="light" className="bg-paper pb-14 pt-36 lg:pt-44">
        <div className="wrap">
          <SectionHead
            as="h1"
            label="Contact"
            title="Let’s talk about"
            accent="your next product."
            aside={
              <div className="flex max-w-[400px] flex-col gap-4" data-reveal="">
                <p className="t-body-l text-body">Share a few details and I’ll reply within 24 hours with next steps — usually a short call to understand your goals.</p>
                <span className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-heading"><span className="size-2 animate-pulse rounded-full bg-accent-500" /> Booking projects for January 2027</span>
              </div>
            }
          />
        </div>
      </section>
      <PlansStrip light />
      <ContactBlock heading={false} />
    </>
  );
}
