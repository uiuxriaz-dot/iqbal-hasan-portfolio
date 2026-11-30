import type { Metadata } from "next";
import { PageHead } from "@/shared/components/page-head";
import { ContactExperience } from "@/modules/contact/components/contact-experience";
import { FaqSection } from "@/modules/faq/components/faq-section";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHead tag="Contact" lines={["Let’s talk about", "your project"]} lead="Tell me what you’re building. I reply within 24 hours and can sign an NDA on request." />
      <ContactExperience id="ct3" compact />
      <FaqSection id="fq3" lines={["Before you write"]} />
    </>
  );
}
