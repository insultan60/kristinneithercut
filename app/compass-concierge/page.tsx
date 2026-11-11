import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CtaButton, GhostButton, SectionHead } from "@/components/ui";
import { concierge, media } from "@/lib/site";

export const metadata: Metadata = { title: "Compass Concierge" };

export default function ConciergePage() {
  return (
    <>
      <PageHero
        eyebrow="Compass Concierge"
        title={concierge.lead.replace(/\*$/, "")}
        intro={concierge.pitch}
        image={media("https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/shiugma5bzt3si946r5v")}
        crumbs={[["Compass Concierge", "/compass-concierge"]]}
      >
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/contact">Let&apos;s Connect</CtaButton>
          <GhostButton href="/home-valuation" tone="light">Get Your Home Value</GhostButton>
        </div>
      </PageHero>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <Reveal><SectionHead index="01" eyebrow="Why Concierge" title="Smart, Fast," italic="Transparent, Easy" /></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {concierge.pillars.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="rounded-[26px] border border-line bg-white p-8">
                <span className="tnum font-serif text-[15px] text-taupe">0{i + 1}</span>
                <h2 className="mt-8 font-serif text-[32px] italic">{t}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso px-5 py-24 text-white md:px-10">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><SectionHead index="02" eyebrow="Covered Services" title="What Concierge" italic="Can Cover" tone="light" align="left" lead="Zero due until closing.*" /></Reveal>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {concierge.services.map((s) => (
              <li key={s} className="flex items-center gap-3 border-b border-white/10 py-4 text-[15px] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e0b39b]" />{s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
