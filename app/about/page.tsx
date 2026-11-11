import type { Metadata } from "next";
import AgentCard from "@/components/AgentCard";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import { CtaButton, Eyebrow, GhostButton } from "@/components/ui";
import { STATS, about, agent, lp } from "@/lib/site";

export const metadata: Metadata = { title: "About Kristin" };

export default function AboutPage() {
  const paras = about.bio[0].split(/(?<=\.) (?=Kristin honed|Kristin's experience)/);
  return (
    <>
      <PageHero eyebrow="About Kristin" title="Meet" italic="Kristin Neithercut" intro={about.headline} image={lp("ce736d2e-cb19-45cd-81df-06e425f81c86")} crumbs={[["About", "/about"]]}>
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/contact">Book a Consultation</CtaButton>
          <GhostButton href="/testimonials" tone="light">Read Testimonials</GhostButton>
        </div>
      </PageHero>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal className="relative lg:sticky lg:top-28 lg:self-start">
            <div className="h-[520px] overflow-hidden rounded-[30px] md:h-[720px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={agent.portrait} alt={agent.name} className="h-full w-full bg-sand object-cover object-top" />
            </div>
            <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-espresso/60 px-6 py-4 text-white backdrop-blur-md">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] text-white/70 uppercase">{agent.name}</p>
                <p className="mt-1.5 font-serif text-lg">{agent.brokerage} · CA DRE# {agent.dre}</p>
              </div>
              <span className="font-serif text-[46px] leading-none text-white/25" aria-hidden>01</span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow index="01">Her Story</Eyebrow>
            <p className="mt-7 font-serif text-[28px] leading-[1.25] italic md:text-[38px]">{about.intro}</p>
            {paras.map((p) => (
              <p key={p.slice(0, 24)} className="mt-7 text-[16.5px] leading-[1.85] text-ink/75">{p}</p>
            ))}
            <div className="mt-12 grid grid-cols-3 gap-3">
              {STATS.map((s) => (
                <div key={s.t} className="rounded-2xl bg-cream-2 p-5">
                  <p className="font-serif text-[30px] leading-none md:text-[40px]">{s.n}</p>
                  <p className="mt-3 text-[12.5px] leading-snug text-muted">{s.t}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 max-w-md">
              <AgentCard heading="Contact Details" cta="Book a Consultation" />
            </div>
          </Reveal>
        </div>
      </section>
      <Testimonials index="02" />
    </>
  );
}
