import Link from "next/link";
import LineContactForm from "@/components/LineContactForm";
import QuoteSlider from "@/components/QuoteSlider";
import RecordSale from "@/components/RecordSale";
import Reveal from "@/components/Reveal";
import StoryHero from "@/components/StoryHero";
import { SqButton, TLink } from "@/components/ui";
import PathPointer from "@/components/PathPointer";
import { STATS, about, agent, concierge, getListing, guides, listings, lp, mailto, neighborhoods, sold, tel, testimonials } from "@/lib/site";

const RECORD = "1827368449529580673-820-e-grinnell-dr";

/** Condensed-caps eyebrow above every heading. */
function Eyebrow({ children, tone = "olive", className = "" }: { children: React.ReactNode; tone?: "olive" | "muted" | "light"; className?: string }) {
  const c = { olive: "text-olive", muted: "text-muted", light: "text-[#c9cbb4]" }[tone];
  return <p className={`cond text-[14px] !tracking-[0.2em] ${c} ${className}`}>{children}</p>;
}

const money = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M` : `$${Math.round(n / 1e3)}K`);
const num = (p: string) => Number(p.replace(/[^\d.]/g, "")) || 0;

export default function Home() {
  const record = getListing(RECORD)!;
  const offered = listings.filter((l) => l.active && l.kind === "sale").slice(0, 6);
  const uniqueSold = [...new Map(sold.map((l) => [`${l.street}|${l.city}`, l])).values()];
  const inCity = (name: string) => uniqueSold.filter((l) => l.city.toLowerCase() === name.toLowerCase());
  const quotes = testimonials.filter((t) => t.text.length < 700).slice(0, 4);
  const hoods = neighborhoods.map((n) => ({ n, sales: inCity(n.name) }));
  const total = uniqueSold.reduce((a, l) => a + num(l.price), 0);

  return (
    <>
      <PathPointer />
      <StoryHero
        caption={`${record.street}, ${record.city} · Sold ${record.price}`}
        href={`/properties/${record.slug}`}
        frames={[
          { src: record.photos[0], label: "Facade" },
          { src: record.photos[3], label: "Twilight" },
          { src: record.photos[5], label: "Living room" },
          { src: record.photos[15], label: "Gardens" },
        ]}
      />

      {/* Ranking: nested squares (U.S. › California › Burbank) beside the big figure */}
      <section className="bg-charcoal px-5 py-24 text-white md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1080px] items-center gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="rank-us relative mx-auto aspect-square w-full max-w-[440px] border border-[#44473a]">
              <span className="rank-lbl cond absolute top-5 left-6 text-[11px] text-white/45">United States</span>
              <div className="rank-ca absolute inset-[13%] border border-white/45">
                <span className="rank-lbl cond absolute top-5 left-5 text-[11px] text-white/80">California</span>
                <div className="rank-bb absolute right-[12%] bottom-[10%] h-[42%] w-[46%] border border-white/70 bg-olive">
                  <span className="rank-lbl cond absolute top-3 left-4 text-[11px] text-white">Burbank</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow tone="light">Track Record · Kristin Neithercut</Eyebrow>
            <p className="display-light mt-4 text-[110px] leading-none md:text-[170px]">
              <span className="align-top text-[0.45em] text-white/60">Top</span> 1%
            </p>
            <p className="font-serif text-[34px] font-light italic md:text-[40px]">of agents in the U.S.</p>
            <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-[#44473a] pt-8">
              {[STATS[1], STATS[0]].map((s) => (
                <div key={s.t}>
                  <dt className="display-light text-[46px] leading-none md:text-[56px]">{s.n}</dt>
                  <dd className="cond mt-3 text-[12px] text-[#c9cbb4]">{s.t}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[12px] text-white/55">Source: Kristin Neithercut&rsquo;s own bio at {agent.brokerage}.</p>
          </Reveal>
        </div>
      </section>

      {/* Buy | Sell — white, split by a hairline; a photo grows out of the centre on hover */}
      <section className="grid border-b border-[#d8d8cf] bg-white md:grid-cols-2">
        {[
          { who: "For buyers", t: "Buy", line: "Find the right home, before everyone else does.", steps: guides.buyers.steps, href: "/buyers", cta: "Tell Kristin what you're looking for", img: getListing("4343-forman-ave-toluca-lake-ca-us-91602-24-344867")?.photos[0] ?? record.photos[1] },
          { who: "For sellers", t: "Sell", line: "Get the most, and see every step of how.", steps: guides.sellers.steps, href: "/home-valuation", cta: "What's my home worth?", img: lp("2221fa4a-0d04-4ed5-9c85-ec2a0e64fa3f") },
        ].map((f, k) => (
          <Link key={f.t} href={f.href} className={`path relative isolate flex min-h-[620px] flex-col items-center justify-center overflow-hidden px-8 py-24 text-center ${k === 0 ? "md:border-r md:border-[#d8d8cf]" : "border-t border-[#d8d8cf] md:border-t-0"}`}>
            <span className="pour absolute inset-0 -z-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.img} alt="" className="h-full w-full object-cover" />
              <span className="absolute inset-0 bg-[rgba(30,32,26,.74)]" />
            </span>
            <p className="path-t cond text-[14px] text-muted">{f.who}</p>
            <h2 className="path-t display-light mt-6 text-[96px] leading-none text-charcoal md:text-[128px]">{f.t}</h2>
            <p className="path-t mt-6 text-[17px] font-light text-muted">{f.line}</p>
            <ul className="mt-6 space-y-3">
              {f.steps.slice(0, 3).map((s) => <li key={s.title} className="path-t text-[15px] font-light text-muted">{s.title}</li>)}
            </ul>
            <span className="path-t cond mt-10 text-[14px] text-olive">{f.cta} <span aria-hidden>→</span></span>
          </Link>
        ))}
      </section>

      {/* Currently offered — on stone, film-card style */}
      <section className="bg-stone px-5 py-24 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1080px]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <Eyebrow tone="muted">Exclusive Listings · {agent.brokerage}</Eyebrow>
              <h2 className="display-light mt-3 text-[40px] md:text-[48px]">Currently <em>Offered</em></h2>
            </Reveal>
            <TLink href="/properties" className="text-charcoal">All properties</TLink>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {offered.map((l, i) => (
              <Reveal key={l.slug} delay={(i % 2) * 90} className={i === 0 ? "md:col-span-2" : ""}>
                <Link href={`/properties/${l.slug}`} className="group block">
                  <div className={`wipe overflow-hidden bg-[#e3e3d8] ${i === 0 ? "aspect-[21/9]" : "aspect-[16/9]"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.photos[0]} alt={`${l.street}, ${l.city}`} className="h-full w-full object-cover !transition-transform !duration-[1.6s] group-hover:!scale-[1.03]" />
                  </div>
                  <h3 className="mt-5 font-serif text-[24px] font-light">{l.street}</h3>
                  <p className="mt-1 text-[14px] font-light text-muted">
                    {l.city}{l.beds && ` · ${l.beds} bd`}{l.baths && ` · ${l.baths} ba`}{l.sqft && ` · ${l.sqft} sq ft`} · {l.price}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RecordSale
        eyebrow={`Record Sale · ${record.city}`}
        title={record.street}
        price={record.price}
        href={`/properties/${record.slug}`}
        rows={[
          ["Address", `${record.street}, ${record.city}`],
          ["Closed", record.date],
          ["Residence", `${record.beds} Bed · ${record.baths} Bath · ${record.sqft} Sq Ft`],
          ["Built", `c. ${record.year}, fully renovated · ${record.lot} lot`],
        ]}
        story="A 1923 Burbank estate, restored by hand: limestone and marble floors, coffered ceilings, a grand black-and-white entry and formal gardens made for entertaining. A result like this comes from pricing it for what it really is, and putting it in front of the buyers who can see it."
        photos={[
          { label: "Day", src: record.photos[4] },
          { label: "Twilight", src: record.photos[2] },
          { label: "Entry", src: record.photos[17] },
        ]}
      />

      {/* Sell with Kristin — photo with an overlapping card, numbered rows */}
      <section className="bg-white px-5 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1080px] items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative pb-24 lg:pr-10">
            <div className="wipe aspect-[4/5] w-[88%] overflow-hidden bg-[#e3e3d8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={record.photos[6]} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="absolute right-0 bottom-0 w-[62%] border border-[#d8d8cf] bg-white p-6 shadow-[0_20px_50px_rgba(46,49,40,.08)]">
              <div className="flex items-center justify-between border-b border-[#d8d8cf] pb-3">
                <p className="cond text-[12px] font-semibold text-charcoal">{agent.brokerage} Concierge</p>
                <span className="cond bg-olive px-2 py-1 text-[10px] text-white">Included</span>
              </div>
              <ul>
                {concierge.pillars.slice(0, 4).map(([t]) => (
                  <li key={t} className="border-b border-[#d8d8cf] py-3 text-[14px] font-light text-charcoal last:border-0">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Sell with Kristin</Eyebrow>
            <h2 className="display-light mt-3 text-[40px] leading-[1.12] md:text-[48px]">A Plan for Every Step, <em>from Price to Close.</em></h2>
            <ol className="mt-10 border-t border-[#d8d8cf]">
              {guides.sellers.steps.slice(1, 5).map((s, i) => (
                <li key={s.title} className="flex gap-6 border-b border-[#d8d8cf] py-5">
                  <span className="display-light text-[34px] leading-none text-olive">0{i + 1}</span>
                  <div>
                    <p className="font-serif text-[21px]">{s.title}</p>
                    {s.body?.[0] && <p className="mt-1 line-clamp-2 text-[15px] font-light text-muted">{s.body[0].split(/(?<=\.)\s/)[0]}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <SqButton href="/home-valuation" className="mt-9">Get your home evaluation</SqButton>
          </Reveal>
        </div>
      </section>

      {/* Full-width photo band with corner captions */}
      <section className="relative h-[62vh] min-h-[380px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={record.photos[13]} alt="" className="kenburns h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent">
          <div className="cond mx-auto flex max-w-[1080px] justify-between px-5 pt-16 pb-7 text-[12px] text-white">
            <span>Burbank, in the afternoon light</span>
            <span>{record.street} · {record.city}</span>
          </div>
        </div>
      </section>

      {/* Where Kristin sells — olive grid */}
      <section className="bg-olive px-5 py-24 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="text-center">
            <Eyebrow tone="light" className="!text-white">Where Kristin Sells</Eyebrow>
            <h2 className="display-light mt-3 text-[40px] md:text-[48px]">Know the Valley, <em>Street</em> by Street</h2>
          </Reveal>
          <div className="mt-14 grid border-t border-l border-[#a3a68a] sm:grid-cols-2 lg:grid-cols-4">
            {hoods.map(({ n, sales }) => (
              <Link key={n.slug} href={`/neighborhoods/${n.slug}`} className="group flex min-h-[210px] flex-col justify-between border-r border-b border-[#a3a68a] p-6 transition-colors hover:bg-white/[.06]">
                <div>
                  <p className="font-serif text-[30px] leading-tight font-light">{n.name}</p>
                  <p className="mt-1 text-[13px] font-light text-[#e4e5d6]">{n.walk ? `Walk Score ${n.walk}` : "Neighborhood guide"}</p>
                </div>
                <div className="flex items-end justify-between">
                  <span className="cond text-[11px] font-semibold">{sales.length ? `${sales.length} sale${sales.length === 1 ? "" : "s"}` : "Guide"} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                  {sales.length > 0 && <span className="font-serif text-[24px] font-light">{money(sales.reduce((a, l) => a + num(l.price), 0))}</span>}
                </div>
              </Link>
            ))}
            <Link href="/properties" className="group flex min-h-[210px] flex-col justify-between border-r border-b border-[#a3a68a] p-6 transition-colors hover:bg-white/[.06]">
              <div>
                <p className="font-serif text-[30px] leading-tight font-light">Every sale</p>
                <p className="mt-1 text-[13px] font-light text-[#e4e5d6]">Shown on this site</p>
              </div>
              <div className="flex items-end justify-between">
                <span className="cond text-[11px] font-semibold">{uniqueSold.length} sales</span>
                <span className="font-serif text-[24px] font-light">{money(total)}</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Client words — one big quote at a time */}
      <section className="bg-white px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow tone="muted" className="text-center">Client Words</Eyebrow>
          <div className="mt-8"><QuoteSlider quotes={quotes} /></div>
          <div className="mt-8 flex justify-center"><TLink href="/testimonials" className="text-charcoal">Read all reviews</TLink></div>
        </Reveal>
      </section>

      {/* Who you work with */}
      <section className="bg-stone px-5 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1080px] items-center gap-14 lg:grid-cols-[0.85fr_1fr]">
          <Reveal>
            <div className="wipe aspect-[4/5] overflow-hidden bg-[#e3e3d8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={agent.portrait} alt={agent.name} className="h-full w-full object-cover object-top" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow tone="muted">Who You Work With</Eyebrow>
            <h2 className="display-light mt-3 text-[44px] md:text-[54px]">Kristin <em>Neithercut</em></h2>
            <p className="mt-6 text-[18px] leading-relaxed font-light text-[#55574a]">{about.intro}</p>
            <div className="mt-8 border-t border-[#d8d8cf] pt-7">
              <p className="cond text-[12px] text-muted">Realtor® · {agent.brokerage}</p>
              <div className="mt-4 space-y-1.5 text-[15px] font-light">
                <a href={tel} className="block underline underline-offset-4 hover:text-olive">{agent.phone}</a>
                <a href={mailto} className="block underline underline-offset-4 hover:text-olive">{agent.email}</a>
                <p>{agent.address}</p>
                <p>CA DRE #{agent.dre}</p>
              </div>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <SqButton href="/contact">Talk to Kristin</SqButton>
              <SqButton href="/about" tone="line-dark">About Kristin</SqButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Get in touch */}
      <section id="home-contact" className="bg-charcoal px-5 py-24 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1080px]">
          <Reveal className="text-center">
            <Eyebrow tone="light">Get in Touch</Eyebrow>
            <h2 className="display-light mt-3 text-[40px] md:text-[48px]">Let&rsquo;s Work <em>Together</em></h2>
            <span className="mx-auto mt-8 block h-px w-14 bg-white/40" aria-hidden />
          </Reveal>
          <div className="mt-14 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="cond text-[15px] font-semibold text-white">{agent.name}</p>
              <div className="mt-4 space-y-1.5 text-[15px] font-light text-white/75">
                <p>Realtor® · {agent.brokerage}</p>
                <a href={mailto} className="block text-white hover:underline">{agent.email}</a>
                <a href={tel} className="block hover:text-white">{agent.phone}</a>
                <p>{agent.address}</p>
                <p>CA DRE #{agent.dre}</p>
              </div>
            </div>
            <LineContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
