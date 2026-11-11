import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { GhostButton } from "@/components/ui";
import { events } from "@/lib/site";


export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/community-events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  return e ? { title: e.title } : {};
}

export default async function EventPage({ params }: PageProps<"/community-events/[slug]">) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  if (!e) notFound();
  const others = events.filter((x) => x.slug !== e.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={e.date} title={e.title} crumbs={[["Community Events", "/community-events"], [e.title, `/community-events/${e.slug}`]]} />
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {e.image && <img src={e.image} alt={e.title} className="w-full rounded-[26px]" />}
          {(e.body as string[]).map((p) => <p key={p.slice(0, 30)} className="mt-8 text-[17px] leading-[1.8] text-ink/80">{p}</p>)}
          <div className="mt-12"><GhostButton href="/community-events">← All Events</GhostButton></div>
        </div>
      </section>
      <section className="bg-cream-2 px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-[1280px] gap-6 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/community-events/${o.slug}`} className="group overflow-hidden rounded-[26px] border border-line bg-white">
              <div className="img-zoom aspect-[4/3] overflow-hidden bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {o.image && <img src={o.image} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="p-6">
                <p className="text-[11.5px] tracking-[0.16em] text-muted uppercase">{o.date}</p>
                <h2 className="mt-2 font-serif text-[22px] leading-tight">{o.title}</h2>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
