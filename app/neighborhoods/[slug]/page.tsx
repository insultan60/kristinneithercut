import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CtaButton, GhostButton, SectionHead } from "@/components/ui";
import { getNeighborhood, listingsIn, neighborhoods } from "@/lib/site";


export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/neighborhoods/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  return n ? { title: n.title, description: n.tagline } : {};
}

export default async function NeighborhoodPage({ params }: PageProps<"/neighborhoods/[slug]">) {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) notFound();
  const homes = listingsIn(n.name);
  const others = neighborhoods.filter((x) => x.slug !== n.slug);
  const facts = [
    ["Total Population", n.population, "U.S. Census Bureau"],
    ["Median Age", n.medianAge, "U.S. Census Bureau"],
    ["Walk Score", n.walk, n.walkLabel],
    ["Bike Score", n.bike, n.bikeLabel],
    ["Transit Score", n.transit, n.transitLabel],
  ].filter(([, v]) => v);

  return (
    <>
      <PageHero eyebrow={`Welcome to ${n.name}`} title={n.title} intro={n.tagline} image={n.image} crumbs={[["Neighborhoods", "/neighborhoods"], [n.name, `/neighborhoods/${n.slug}`]]}>
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/contact">Talk to Kristin About {n.name}</CtaButton>
          {homes.length > 0 && <GhostButton href="#homes" tone="light">See {homes.length} Properties</GhostButton>}
        </div>
      </PageHero>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <Reveal><SectionHead index="01" eyebrow="Area Overview" title="Overview for" italic={`${n.name}, CA`} align="left" lead={n.overview ? `${n.overview}.` : undefined} /></Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5">
            {facts.map(([k, v, note], i) => (
              <Reveal key={k} delay={i * 60} className="rounded-[22px] border border-line bg-white p-6">
                <dt className="text-[10.5px] font-semibold tracking-[0.18em] text-muted uppercase">{k}</dt>
                <dd className="tnum mt-4 font-serif text-[38px] leading-none">{v}</dd>
                <dd className="mt-3 text-[12.5px] text-taupe">{note}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-5 text-[12px] text-muted">Data provided by the U.S. Census Bureau, Walk Score and Yelp.</p>
        </div>
      </section>

      {homes.length > 0 && (
        <section id="homes" className="bg-cream-2 px-5 py-24 md:px-10">
          <div className="mx-auto max-w-[1280px]">
            <Reveal><SectionHead index="02" eyebrow="Kristin's Listings" title="Properties in" italic={n.name} align="left" /></Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {homes.slice(0, 9).map((l) => <ListingCard key={l.slug} l={l} />)}
            </div>
            {homes.length > 9 && <div className="mt-12"><GhostButton href="/properties">View All Properties</GhostButton></div>}
          </div>
        </section>
      )}

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <p className="text-[10.5px] font-semibold tracking-[0.28em] text-muted uppercase">Explore Other Neighborhoods</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/neighborhoods/${o.slug}`} className="rounded-full border border-ink/20 px-6 py-3 text-[14px] font-medium transition hover:border-ink hover:bg-ink hover:text-white">{o.name}</Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
