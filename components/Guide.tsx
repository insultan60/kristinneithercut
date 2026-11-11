import Link from "next/link";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import { CtaButton, Eyebrow, GhostButton } from "./ui";
import { guides } from "@/lib/site";

export default function Guide({ which, image }: { which: "buyers" | "sellers"; image: string }) {
  const g = guides[which];
  const buyers = which === "buyers";
  const other: [string, string] = buyers ? ["Seller's Guide", "/sellers"] : ["Buyer's Guide", "/buyers"];
  return (
    <>
      <PageHero eyebrow={buyers ? "Homebuyer's Guide" : "Seller's Guide"} title={g.title} intro={g.lead} image={image} crumbs={[[buyers ? "Buyers" : "Sellers", `/${which}`]]}>
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/contact">Book a Consultation</CtaButton>
          <GhostButton href={buyers ? "/properties" : "/home-valuation"} tone="light">{buyers ? "Browse Properties" : "Get Your Home Value"}</GhostButton>
        </div>
      </PageHero>

      <section className="px-5 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[320px_1fr] lg:gap-20">
          {/* Step index */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{g.steps.length} Steps</Eyebrow>
            <ol className="mt-6 space-y-1">
              {g.steps.map((s) => (
                <li key={s.n}>
                  <a href={`#step-${s.n}`} className="flex gap-4 rounded-xl px-3 py-2.5 text-[14.5px] transition hover:bg-cream-2">
                    <span className="tnum w-6 text-taupe">{String(s.n).padStart(2, "0")}</span>{s.title}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-[22px] bg-espresso p-6 text-white">
              <p className="font-serif text-[22px] leading-tight">Questions about your next move?</p>
              <CtaButton href="/contact" className="mt-5 w-full">Let&apos;s Connect</CtaButton>
            </div>
          </aside>

          <div>
            {g.intro.map((p) => (
              <p key={p.slice(0, 30)} className="font-serif text-[24px] leading-[1.4] md:text-[30px]">{p}</p>
            ))}
            <div className="mt-14 space-y-5">
              {g.steps.map((s) => (
                <Reveal key={s.n}>
                  <article id={`step-${s.n}`} className="scroll-mt-28 rounded-[26px] border border-line bg-white p-8 md:p-10">
                    <div className="flex items-baseline gap-5">
                      <span className="tnum font-serif text-[44px] leading-none text-taupe/60 italic">{String(s.n).padStart(2, "0")}</span>
                      <h2 className="font-serif text-[28px] leading-tight md:text-[34px]">{s.title}</h2>
                    </div>
                    <div className="mt-6 space-y-4 text-[16px] leading-[1.8] text-ink/75">
                      {s.body.map((b) => <p key={b.slice(0, 30)}>{b}</p>)}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-14 flex flex-wrap gap-3">
              <CtaButton href="/contact">Book a Consultation</CtaButton>
              <GhostButton href={other[1]}>Read the {other[0]}</GhostButton>
              <Link href="/compass-concierge" className="self-center px-3 text-[13px] font-semibold underline-offset-4 hover:underline">Compass Concierge →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
