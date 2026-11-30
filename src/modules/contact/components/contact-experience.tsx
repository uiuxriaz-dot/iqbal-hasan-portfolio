import Image from "next/image";
import { site } from "@/modules/site/config";
import { images } from "@/shared/assets/images";
import { Heading } from "@/shared/components/heading";
import { Section } from "@/shared/components/section";
import { Tag } from "@/shared/components/tag";
import { WhatsAppLink } from "@/shared/components/whatsapp-link";
import { InquiryForm } from "./inquiry-form";

const prompts = [
  ["What exists today?", "A new idea, a current product, or a design that already has users."],
  ["What is getting in the way?", "User problems, unclear flows, inconsistent screens or slow delivery."],
  ["What should change?", "The result you want for your users, your team or your business."],
] as const;

interface ContactExperienceProps {
  id?: string;
  /** Hide the big intro heading (used on the Contact page, which already has a page header). */
  compact?: boolean;
}

/** "Start a project" block: a short brief checklist on the left, the inquiry form on the right. */
export function ContactExperience({ id = "ct2", compact = false }: ContactExperienceProps) {
  return (
    <Section pal="light" aria-labelledby={id} className="contact-experience">
      {compact ? (
        <h2 id={id} className="sr-only">
          Project inquiry
        </h2>
      ) : (
        <div className="contact-head">
          <div>
            <Tag>Start a project / Project inquiry</Tag>
            <Heading id={id} lines={["Tell me what you’re building.", { text: "A few useful details are enough.", className: "text-[#1a9d56]" }]} className="text-[clamp(36px,4.8vw,76px)]" />
          </div>
          <p data-reveal="" className="section-intro">
            I use this context to understand the problem before suggesting scope, timeline or the right next step.
          </p>
        </div>
      )}
      <div className="contact-grid">
        <aside className="contact-brief" data-reveal="">
          <span className="contact-brief-label">Before you send it</span>
          <h3>Three things make the first conversation useful.</h3>
          <ol>
            {prompts.map(([t, d], i) => (
              <li key={t} data-spot="">
                <span>0{i + 1}</span>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="contact-person">
            <Image src={images.card} alt="Iqbal Hasan" width={64} height={64} className="size-16 rounded-full object-cover" />
            <div>
              <b>Iqbal Hasan</b>
              <span>UI/UX Designer</span>
            </div>
          </div>
          <div className="contact-direct">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <WhatsAppLink />
          </div>
        </aside>
        <div className="contact-form-card" data-reveal="">
          <InquiryForm />
        </div>
      </div>
    </Section>
  );
}
