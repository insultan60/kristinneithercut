import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IconStar } from "@/components/Icons";
import { CtaButton } from "@/components/ui";
import { lp, testimonials } from "@/lib/site";

export const metadata: Metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Testimonials" title="See Why My Clients" italic="Love Me" intro="Read what my clients have to say about working with me." image={lp("11545a47-9d45-4774-a59d-9ca3a37a0a6d")} crumbs={[["Testimonials", "/testimonials"]]}>
        <div className="flex items-center gap-4 text-white">
          <span className="flex gap-1 text-[#e0b39b]">{Array.from({ length: 5 }, (_, k) => <IconStar key={k} />)}</span>
          <span className="text-[14px] text-white/80">{testimonials.length} five-star reviews</span>
        </div>
      </PageHero>
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1280px] columns-1 gap-6 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} className="mb-6 break-inside-avoid">
              <figure className={`rounded-[26px] p-8 md:p-9 ${i % 4 === 0 ? "bg-espresso text-white" : "border border-line bg-white"}`}>
                <span className={`flex gap-1 ${i % 4 === 0 ? "text-[#e0b39b]" : "text-clay"}`}>{Array.from({ length: 5 }, (_, k) => <IconStar key={k} className="h-3.5 w-3.5" />)}</span>
                <blockquote className="mt-5 font-serif text-[19px] leading-[1.55]">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className={`mt-7 border-t pt-5 text-[13.5px] font-semibold ${i % 4 === 0 ? "border-white/15 text-white/80" : "border-line text-muted"}`}>{t.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center"><CtaButton href="/contact">Work With Kristin</CtaButton></div>
      </section>
    </>
  );
}
