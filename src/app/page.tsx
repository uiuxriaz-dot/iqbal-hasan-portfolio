import { Hero } from "@/sections/home/hero";
import { Logos } from "@/sections/home/logos";
import { About } from "@/sections/home/about";
import { HomeServices } from "@/sections/home/services";
import { SelectedWork } from "@/sections/home/selected-work";
import { Capabilities } from "@/sections/home/capabilities";
import { Process } from "@/sections/shared/process";
import { Why } from "@/sections/home/why";
import { Testimonials } from "@/sections/home/testimonials";
import { Pricing } from "@/sections/shared/pricing";
import { Faq } from "@/sections/shared/faq";
import { ContactBlock } from "@/sections/shared/contact-block";
import { homeFaqs } from "@/data/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Logos />
      <About />
      <HomeServices />
      <SelectedWork />
      <Capabilities />
      <Process />
      <Why />
      <Testimonials />
      <Pricing />
      <Faq items={homeFaqs} />
      <ContactBlock />
    </>
  );
}
