"use client";

import { useRef } from "react";
import { testimonials } from "@/lib/site";
import Reveal from "./Reveal";
import { IconStar } from "./Icons";
import { GhostButton, SectionHead } from "./ui";

// Horizontal rail of review cards on a dark band.
export default function Testimonials({ index }: { index?: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const go = (d: number) => rail.current?.scrollBy({ left: d * (rail.current.clientWidth * 0.8), behavior: "smooth" });

  return (
    <section className="overflow-hidden bg-espresso py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHead index={index} eyebrow="Testimonials" title="See Why My Clients" italic="Love Me" tone="light" align="left" lead={`${testimonials.length} five-star reviews from buyers, sellers and renters.`} />
          </Reveal>
          <Reveal className="flex items-center gap-3">
            {[-1, 1].map((d) => (
              <button key={d} onClick={() => go(d)} aria-label={d < 0 ? "Previous reviews" : "Next reviews"} className="grid h-12 w-12 place-items-center rounded-full border border-white/30 transition hover:bg-white hover:text-ink">
                {d < 0 ? "←" : "→"}
              </button>
            ))}
            <GhostButton href="/testimonials" tone="light" className="ml-2">All Reviews</GhostButton>
          </Reveal>
        </div>
      </div>
      <div ref={rail} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 md:scroll-px-10 md:px-10 xl:px-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]">
        {testimonials.map((t, i) => (
          <figure key={i} className="flex w-[86vw] shrink-0 snap-start flex-col justify-between rounded-[26px] border border-white/12 bg-white/[0.04] p-8 sm:w-[440px] md:p-10">
            <div>
              <span className="flex gap-1 text-[#e0b39b]">{Array.from({ length: 5 }, (_, k) => <IconStar key={k} className="h-3.5 w-3.5" />)}</span>
              <blockquote className="mt-6 line-clamp-[9] font-serif text-[19px] leading-[1.5] text-white/90">&ldquo;{t.text}&rdquo;</blockquote>
            </div>
            <figcaption className="mt-8 flex items-center gap-3 border-t border-white/12 pt-5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 font-serif text-sm">{t.author.replace(/[^A-Z]/g, "").slice(0, 2) || "★"}</span>
              <span className="text-[14px] font-medium">{t.author}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
