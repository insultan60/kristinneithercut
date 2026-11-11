import Link from "next/link";
import { guides } from "@/lib/site";
import Reveal from "./Reveal";
import { CtaButton, GhostButton, SectionHead } from "./ui";

// Image + the guide's real steps, alternating sides (Brandon v2 "GuideSection").
export default function GuideSection({ which, index, image, flip = false }: { which: "buyers" | "sellers"; index: string; image: string; flip?: boolean }) {
  const g = guides[which];
  const buyers = which === "buyers";
  return (
    <section className={`px-5 py-24 md:px-10 md:py-28 ${flip ? "bg-cream-2" : ""}`}>
      <div className={`mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-2 lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Reveal className="relative">
          <div className="img-zoom h-[420px] overflow-hidden rounded-[30px] md:h-[600px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-espresso px-6 py-5 text-white shadow-2xl md:left-10">
            <p className="font-serif text-[40px] leading-none">{g.steps.length}</p>
            <p className="mt-1 text-[11px] tracking-[0.2em] text-white/60 uppercase">Steps</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionHead index={index} eyebrow={buyers ? "Homebuyer's Guide" : "Seller's Guide"} title={buyers ? "Buying a Home," : "Selling Your Home,"} italic="Step by Step" align="left" lead={g.intro[0]} />
          <ol className="mt-10 border-t border-line">
            {g.steps.slice(0, 5).map((s) => (
              <li key={s.n}>
                <Link href={`/${which}#step-${s.n}`} className="group flex items-center gap-6 border-b border-line py-4 transition-colors hover:text-clay">
                  <span className="tnum w-8 font-serif text-[15px] text-taupe">{String(s.n).padStart(2, "0")}</span>
                  <span className="flex-1 font-serif text-[21px]">{s.title}</span>
                  <span className="text-taupe transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <CtaButton href={`/${which}`}>{buyers ? "Read the Buyer's Guide" : "Read the Seller's Guide"}</CtaButton>
            <GhostButton href={buyers ? "/properties" : "/home-valuation"}>{buyers ? "Browse Properties" : "Get Your Home Value"}</GhostButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
