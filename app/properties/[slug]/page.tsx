import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AgentCard from "@/components/AgentCard";
import Gallery from "@/components/Gallery";
import ListingCard from "@/components/ListingCard";
import { IconBath, IconBed, IconPin, IconRuler } from "@/components/Icons";
import { Eyebrow } from "@/components/ui";
import { getListing, listings } from "@/lib/site";


export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = getListing(slug);
  return l ? { title: `${l.street}, ${l.city}`, description: l.description.slice(0, 160) } : {};
}

export default async function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) notFound();

  const facts = [
    ["Lot Size", l.lot], ["Year Built", l.year], ["Property Type", l.type], ["MLS ID", l.mls],
    [l.status === "Leased" ? "Date Leased" : "Date Sold", l.active ? "" : l.date],
  ].filter(([, v]) => v);
  const specs = [
    [IconBed, l.beds, "Bedrooms"], [IconBath, l.baths, "Bathrooms"], [IconRuler, l.sqft, "Sq.Ft."],
  ].filter(([, v]) => v) as [typeof IconBed, string, string][];
  const more = listings.filter((x) => x.slug !== l.slug && x.city === l.city).slice(0, 3);

  return (
    <>
      <div className="bg-espresso pt-[92px]" />
      <section className="bg-cream px-3 pt-3 md:px-5 md:pt-5">
        <Gallery photos={l.photos} alt={`${l.street}, ${l.city}`} />
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-muted">
            <Link href="/" className="hover:text-ink">Home</Link> <span className="opacity-50">/</span> <Link href="/properties" className="hover:text-ink">Properties</Link> <span className="opacity-50">/</span> {l.street}
          </nav>
          <div className="mt-8 flex flex-col gap-8 border-b border-line pb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="rounded-full bg-ink px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white uppercase">{l.status}</span>
              <h1 className="display mt-6 text-[42px] md:text-[68px]">{l.street}</h1>
              <p className="mt-3 flex items-center gap-2 text-[13px] font-medium tracking-[0.14em] text-muted uppercase"><IconPin className="h-4 w-4" />{l.city}, CA {l.zip}</p>
            </div>
            <div className="lg:text-right">
              <p className="tnum font-serif text-[40px] leading-none md:text-[56px]">{l.price}</p>
              <div className="mt-5 flex gap-6 text-[14px] text-muted lg:justify-end">
                {specs.map(([Icon, v, k]) => <span key={k} className="flex items-center gap-2"><Icon className="h-4 w-4 text-taupe" /><b className="font-semibold text-ink">{v}</b> {k}</span>)}
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_380px]">
            <div>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {facts.map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-cream-2 px-5 py-4">
                    <dt className="text-[10.5px] font-semibold tracking-[0.18em] text-muted uppercase">{k}</dt>
                    <dd className="tnum mt-1.5 font-serif text-[21px]">{v}</dd>
                  </div>
                ))}
              </dl>

              {l.description && (
                <div className="mt-16">
                  <Eyebrow index="01">Property Description</Eyebrow>
                  <p className="mt-7 text-[16.5px] leading-[1.85] text-ink/80">{l.description}</p>
                </div>
              )}

              {l.details.length > 0 && (
                <div className="mt-16">
                  <Eyebrow index="02">Features &amp; Amenities</Eyebrow>
                  <dl className="mt-7 overflow-hidden rounded-[22px] border border-line bg-white">
                    {l.details.map(([k, v], i) => (
                      <div key={k + v} className={`grid gap-1 px-6 py-4 text-[14.5px] sm:grid-cols-[210px_1fr] ${i ? "border-t border-line" : ""}`}>
                        <dt className="text-muted">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <AgentCard />
            </aside>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-cream-2 px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1280px]">
            <Eyebrow>Similar Homes</Eyebrow>
            <h2 className="display mt-6 text-[34px] md:text-[48px]">More in <em>{l.city}</em></h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((x) => <ListingCard key={x.slug} l={x} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
