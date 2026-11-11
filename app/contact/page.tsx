import type { Metadata } from "next";
import AgentCard from "@/components/AgentCard";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { SectionHead } from "@/components/ui";
import { IconPin } from "@/components/Icons";
import { agent, lp } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Let's Connect" title="Get in" italic="Touch" intro="Contact Kristin today to discuss all your real estate needs!" image={lp("21913db2-d59b-42f3-8c55-2551914c7675")} crumbs={[["Contact", "/contact"]]} />
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <SectionHead index="01" eyebrow="Leave a Message" title="How Can Kristin" italic="Help?" align="left" />
            <div className="mt-10"><ContactForm /></div>
          </div>
          <aside className="space-y-5 lg:pt-28">
            <AgentCard heading="Contact Details" cta="Call Kristin" />
            <div className="flex gap-4 rounded-[26px] border border-line bg-white p-7 text-[14.5px]">
              <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-taupe" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] text-muted uppercase">Office</p>
                <p className="mt-2">{agent.address}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
