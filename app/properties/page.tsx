import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PropertyGrid from "@/components/PropertyGrid";
import { listings } from "@/lib/site";

export const metadata: Metadata = { title: "Properties" };

export default function PropertiesPage() {
  const sorted = [...listings.filter((l) => l.active), ...listings.filter((l) => !l.active)];
  return (
    <>
      <PageHero
        eyebrow="Explore Properties"
        title="Featured"
        italic="Properties"
        intro={`${listings.length} homes represented by Kristin Neithercut, current listings, sales and leases.`}
        image={listings[0].photos[1]}
        crumbs={[["Properties", "/properties"]]}
      />
      <section className="mx-auto max-w-[1100px] px-5 py-20 md:py-24">
        <PropertyGrid listings={sorted} paged search />
      </section>
    </>
  );
}
