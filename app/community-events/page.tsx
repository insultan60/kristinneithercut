import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { events } from "@/lib/site";

export const metadata: Metadata = { title: "Community Events" };

export default function EventsPage() {
  const [first, ...rest] = events;
  return (
    <>
      <PageHero eyebrow="Community Events" title="Around" italic="Burbank" intro="Neighborhood yard sales, movie nights, open houses and more." image={first.image} crumbs={[["Community Events", "/community-events"]]} />
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <Link href={`/community-events/${first.slug}`} className="group grid overflow-hidden rounded-[30px] border border-line bg-white lg:grid-cols-2">
              <div className="img-zoom h-[340px] overflow-hidden bg-sand lg:h-[460px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={first.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center p-9 md:p-14">
                <p className="text-[11px] font-semibold tracking-[0.24em] text-muted uppercase">Latest · {first.date}</p>
                <h2 className="display mt-5 text-[34px] md:text-[48px]">{first.title}</h2>
                <span className="mt-8 text-[13px] font-semibold underline-offset-4 group-hover:underline">Read more →</span>
              </div>
            </Link>
          </Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((e, i) => (
              <Reveal key={e.slug} delay={(i % 3) * 90}>
                <Link href={`/community-events/${e.slug}`} className="group block overflow-hidden rounded-[26px] border border-line bg-white">
                  <div className="img-zoom aspect-[4/3.2] overflow-hidden bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {e.image && <img src={e.image} alt="" className="h-full w-full object-cover" />}
                  </div>
                  <div className="p-7">
                    <p className="text-[11.5px] font-medium tracking-[0.16em] text-muted uppercase">{e.date}</p>
                    <h2 className="mt-3 font-serif text-[24px] leading-tight">{e.title}</h2>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
