import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrowUR } from "@/components/Icons";
import { listingsIn, neighborhoods } from "@/lib/site";

export const metadata: Metadata = { title: "Neighborhoods" };

export default function NeighborhoodsPage() {
  return (
    <>
      <PageHero eyebrow="Neighborhoods" title="Explore" italic="Neighborhoods" intro="Burbank, Toluca Lake, Studio City, Valley Village, Sherman Oaks and Glendale." image={neighborhoods[1].image} crumbs={[["Neighborhoods", "/neighborhoods"]]} />
      <section className="px-5 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-6 md:grid-cols-2">
          {neighborhoods.map((n, i) => (
            <Reveal key={n.slug} delay={(i % 2) * 100}>
              <Link href={`/neighborhoods/${n.slug}`} className="group block overflow-hidden rounded-[26px] border border-line bg-white">
                <div className="img-zoom relative h-[340px] overflow-hidden md:h-[400px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={n.image} alt={n.name} className="h-full w-full object-cover" />
                  <span className="absolute top-5 left-5 rounded-full bg-white/92 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase backdrop-blur">
                    {listingsIn(n.name).length} properties
                  </span>
                </div>
                <div className="flex items-end justify-between gap-6 p-8">
                  <div>
                    <h2 className="font-serif text-[36px] leading-none">{n.name}</h2>
                    <p className="mt-3 text-[15px] text-muted">{n.tagline}</p>
                    <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-taupe">
                      {n.population && <span>Pop. {n.population}</span>}
                      {n.medianAge && <span>Median age {n.medianAge}</span>}
                      {n.walk && <span>Walk Score {n.walk}</span>}
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 transition group-hover:bg-ink group-hover:text-white"><IconArrowUR className="h-4 w-4" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
