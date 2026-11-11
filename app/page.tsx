import Link from "next/link";
import GuideSection from "@/components/GuideSection";
import Hero from "@/components/Hero";
import PropertyGrid from "@/components/PropertyGrid";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import { IconArrowUR, IconHome, IconMap, IconTag } from "@/components/Icons";
import { CtaButton, Eyebrow, GhostButton, SectionHead } from "@/components/ui";
import { STATS, about, agent, concierge, events, getListing, guides, listings, lp, neighborhoods, testimonials } from "@/lib/site";

const SERVICES = [
  { icon: IconHome, t: "Buy a Home", d: guides.buyers.lead, href: "/buyers", tag: `${guides.buyers.steps.length} steps · from search to closing` },
  { icon: IconTag, t: "Sell Your Home", d: guides.sellers.lead, href: "/sellers", tag: `${guides.sellers.steps.length} steps · from listing to closing` },
  { icon: IconMap, t: "Explore Neighborhoods", d: "Burbank, Toluca Lake, Studio City, Valley Village, Sherman Oaks and Glendale.", href: "/neighborhoods", tag: `${neighborhoods.length} neighborhood guides` },
];

export default function Home() {
  const featured = [...listings.filter((l) => l.active), ...listings.filter((l) => !l.active)];
  const quote = testimonials.find((t) => t.author.startsWith("David"));
  const pull = quote?.text.match(/there's no one better in the greater Burbank area/)?.[0];

  return (
    <>
      <Hero />

      {/* 01 Services */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <SectionHead index="01" eyebrow="Burbank Real Estate" title="Buy, Sell and" italic="Explore" lead={agent.tagline} />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, t, d, href, tag }, i) => (
              <Reveal key={t} delay={i * 90}>
                <Link href={href} className="group flex h-full flex-col rounded-[26px] bg-cream-2 p-9 transition-colors duration-500 hover:bg-espresso hover:text-white">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-sand text-clay transition-colors group-hover:bg-white/10 group-hover:text-[#e0b39b]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-10 font-serif text-[28px] leading-tight">{t}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/70">{d}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-5 transition-colors group-hover:border-white/15">
                    <span className="text-[12px] font-medium text-taupe group-hover:text-white/60">{tag}</span>
                    <IconArrowUR className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 About */}
      <section className="bg-cream-2 px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          {pull && (
            <Reveal className="mx-auto max-w-4xl text-center">
              <Eyebrow index="02" className="justify-center">About Kristin</Eyebrow>
              <p className="mt-8 font-serif text-[28px] leading-[1.25] italic md:text-[44px]">&ldquo;{pull[0].toUpperCase() + pull.slice(1)}.&rdquo;</p>
              <p className="mt-4 text-[13px] text-muted">{quote?.author}, client</p>
            </Reveal>
          )}
          <div className="mt-20 grid items-stretch gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal className="relative">
              <div className="h-[480px] overflow-hidden rounded-[30px] md:h-[680px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={agent.portrait} alt={agent.name} className="h-full w-full bg-sand object-cover object-top" />
              </div>
              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-espresso/60 px-6 py-4 text-white backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.3em] text-white/70 uppercase">{agent.name}</p>
                  <p className="mt-1.5 font-serif text-lg">{agent.brokerage} · CA DRE# {agent.dre}</p>
                </div>
                <span className="font-serif text-[46px] leading-none text-white/25" aria-hidden>01</span>
              </div>
            </Reveal>
            <Reveal delay={120} className="flex flex-col justify-center">
              <Eyebrow>Meet Kristin Neithercut</Eyebrow>
              <h2 className="display mt-6 text-[32px] md:text-[46px]">
                Meet Kristin, a Burbank Real Estate Agent <em>Known for Swift Results</em>
              </h2>
              {about.bio[0].split(/(?<=\.) (?=Kristin honed|Kristin's experience)/).filter((_, i) => i !== 1).map((p) => (
                <p key={p.slice(0, 24)} className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted md:text-[16.5px]">{p}</p>
              ))}
              <div className="mt-12 border-t border-sand-2 pt-10">
                <p className="text-[10px] font-semibold tracking-[0.28em] text-muted uppercase">Verified Track Record</p>
                <div className="mt-6 grid grid-cols-3 gap-6">
                  {STATS.map((s) => (
                    <div key={s.t}>
                      <p className="font-serif text-[32px] leading-none md:text-[44px]">{s.n}</p>
                      <p className="mt-3 text-[12.5px] leading-snug text-muted">{s.t}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-11 flex flex-col gap-3 sm:flex-row">
                <CtaButton href="/contact">Book a Consultation</CtaButton>
                <GhostButton href="/about">Meet Kristin</GhostButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 Properties */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHead index="03" eyebrow="Explore Properties" title="Featured" italic="Properties" align="left"
                lead={`${listings.length} homes represented by Kristin, from current listings to recent sales and leases across Burbank, Toluca Lake, Studio City and beyond.`} />
            </Reveal>
            <Reveal className="flex flex-wrap gap-3">
              <GhostButton href="/neighborhoods">Explore Neighborhoods</GhostButton>
              <CtaButton href="/properties">View All Properties</CtaButton>
            </Reveal>
          </div>
          <div className="mt-14">
            <PropertyGrid listings={featured} limit={6} />
          </div>
        </div>
      </section>

      {/* 04 Buyers / 05 Sellers */}
      <GuideSection which="buyers" index="04" image={getListing("4343-forman-ave-toluca-lake-ca-us-91602-24-344867")?.photos[0] ?? listings[0].photos[0]} />
      <GuideSection which="sellers" index="05" flip image={lp("2221fa4a-0d04-4ed5-9c85-ec2a0e64fa3f")} />

      {/* 06 Neighborhoods */}
      <section className="bg-espresso px-5 py-24 text-white md:px-10 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHead index="06" eyebrow="Neighborhoods" title="Explore" italic="Neighborhoods" tone="light" align="left" lead="Census figures, walkability and Kristin's listings for each area she serves." />
            </Reveal>
            <Reveal><GhostButton href="/neighborhoods" tone="light">All Neighborhoods</GhostButton></Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoods.map((n, i) => (
              <Reveal key={n.slug} delay={(i % 3) * 90}>
                <Link href={`/neighborhoods/${n.slug}`} className="group relative block h-[380px] overflow-hidden rounded-[26px]">
                  <div className="img-zoom absolute inset-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={n.image} alt={n.name} className="h-full w-full object-cover" />
                  </div>
                  <span className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full bg-white/15 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase backdrop-blur">
                    {n.population ? `Pop. ${n.population}` : "Neighborhood"}
                  </span>
                  <span className="absolute inset-x-7 bottom-7 flex items-end justify-between gap-4">
                    <span>
                      <span className="block font-serif text-[34px] leading-none">{n.name}</span>
                      <span className="mt-2 block text-[13.5px] text-white/70">{n.walk ? `Walk Score ${n.walk} · ${n.walkLabel}` : n.tagline}</span>
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/40 transition group-hover:bg-white group-hover:text-ink">
                      <IconArrowUR className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Concierge */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHead index="07" eyebrow="Compass Concierge" title="Sell Faster," italic="for a Higher Price" align="left" lead={concierge.pitch} />
            <div className="mt-10 flex flex-wrap gap-3">
              <CtaButton href="/compass-concierge">How Concierge Works</CtaButton>
              <GhostButton href="/home-valuation">Get Your Home Value</GhostButton>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {concierge.pillars.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="rounded-[22px] border border-line bg-white p-7">
                <span className="tnum font-serif text-[15px] text-taupe">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-[26px] italic">{t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials index="08" />

      {/* 09 Community */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHead index="09" eyebrow="Community Events" title="Around" italic="Burbank" align="left" lead="Neighborhood yard sales, movie nights, open houses and more, hosted by Kristin." />
            </Reveal>
            <Reveal><GhostButton href="/community-events">Past Events</GhostButton></Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {events.slice(0, 3).map((e, i) => (
              <Reveal key={e.slug} delay={i * 90}>
                <Link href={`/community-events/${e.slug}`} className="group block overflow-hidden rounded-[26px] border border-line bg-white">
                  <div className="img-zoom aspect-[4/3.2] overflow-hidden bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {e.image && <img src={e.image} alt="" className="h-full w-full object-cover" />}
                  </div>
                  <div className="p-7">
                    <p className="text-[11.5px] font-medium tracking-[0.16em] text-muted uppercase">{e.date}</p>
                    <h3 className="mt-3 font-serif text-[24px] leading-tight">{e.title}</h3>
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
