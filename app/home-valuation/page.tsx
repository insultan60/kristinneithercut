import type { Metadata } from "next";
import AgentCard from "@/components/AgentCard";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { SectionHead } from "@/components/ui";
import { lp } from "@/lib/site";

export const metadata: Metadata = { title: "Home Valuation" };

export default function ValuationPage() {
  return (
    <>
      <PageHero eyebrow="Home Valuation" title="What Is Your Home" italic="Worth?" intro="Get assistance in determining current property value." image={lp("5555ae1f-d352-4657-b8cf-1f99407f2e83")} crumbs={[["Home Valuation", "/home-valuation"]]} />
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <SectionHead index="01" eyebrow="Request a Valuation" title="Tell Kristin About" italic="Your Home" align="left" />
            <div className="mt-10"><ContactForm subject="Home valuation request" interestDefault="Selling" address /></div>
          </div>
          <aside className="lg:pt-28"><AgentCard heading="Let's Connect" cta="Book a Consultation" /></aside>
        </div>
      </section>
    </>
  );
}
