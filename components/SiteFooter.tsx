import Link from "next/link";
import { agent, lp, mailto, neighborhoods, tel } from "@/lib/site";
import { IconMail, IconPhone, IconPin } from "./Icons";
import { CtaButton, Eyebrow, GhostButton } from "./ui";

const COLS: [string, [string, string][]][] = [
  ["Buy", [["Properties", "/properties"], ["Buyer's Guide", "/buyers"], ["Neighborhoods", "/neighborhoods"]]],
  ["Sell", [["Seller's Guide", "/sellers"], ["Home Valuation", "/home-valuation"], ["Compass Concierge", "/compass-concierge"]]],
  ["Explore", [["About Kristin", "/about"], ["Testimonials", "/testimonials"], ["Community Events", "/community-events"], ["Contact", "/contact"]]],
];

export default function SiteFooter() {
  return (
    <>
      {/* Closing call to action ("Work With Kristin" on her current site) */}
      <section className="footer-cta bg-cream px-3 pb-3 md:px-5 md:pb-5">
        <div className="relative isolate overflow-hidden bg-espresso px-6 py-24 text-center text-white md:py-32">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lp("7dadb6f0-b4ed-4dc6-9c22-fca9062c93c2")} alt="" loading="lazy" className="kenburns absolute inset-0 -z-20 h-full w-full object-cover opacity-55" />
          <div className="scrim absolute inset-0 -z-10" />
          <Eyebrow tone="light" className="justify-center">Work With Kristin</Eyebrow>
          <h2 className="display text-scrim mx-auto mt-8 max-w-3xl text-[36px] md:text-[60px]">
            Contact Kristin Today to Discuss <em>All Your Real Estate Needs</em>
          </h2>
          <p className="text-scrim-sm mx-auto mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/80">
            Get assistance in determining current property value, crafting a competitive offer, writing and negotiating a contract, and much more.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaButton href="/contact">Book a Consultation</CtaButton>
            <GhostButton href={tel} tone="light"><IconPhone className="h-4 w-4" /> Call {agent.phone}</GhostButton>
          </div>
        </div>
      </section>

      <footer className="bg-espresso-2 text-white">
        <div className="mx-auto max-w-[1280px] px-5 pt-20 pb-10 md:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr_1.3fr]">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/logo-white.png`} alt={`${agent.name}, Compass`} width={960} height={232} className="h-16 w-auto" />
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/60">{agent.tagline}.</p>
            </div>
            {COLS.map(([h, links]) => (
              <div key={h}>
                <p className="text-[10px] font-semibold tracking-[0.3em] text-[#e0b39b] uppercase">{h}</p>
                <ul className="mt-5 space-y-3 text-[14px] text-white/75">
                  {links.map(([l, href]) => (
                    <li key={href}><Link href={href} className="link-line hover:text-white">{l}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.3em] text-[#e0b39b] uppercase">Visit &amp; Contact</p>
              <ul className="mt-5 space-y-3.5 text-[14px] text-white/75">
                <li className="flex gap-3"><IconPin className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />{agent.address}</li>
                <li><a href={tel} className="flex gap-3 hover:text-white"><IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />{agent.phone}</a></li>
                <li><a href={mailto} className="flex gap-3 break-all hover:text-white"><IconMail className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />{agent.email}</a></li>
              </ul>
              <p className="mt-8 text-[10px] font-semibold tracking-[0.3em] text-white/45 uppercase">Neighborhoods</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">
                {neighborhoods.map((n, i) => (
                  <span key={n.slug}>{i > 0 && " · "}<Link href={`/neighborhoods/${n.slug}`} className="hover:text-white">{n.name}</Link></span>
                ))}
              </p>
            </div>
          </div>
          <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-7 text-[12px] text-white/45">
            <p>© 2026 {agent.legal} · CA DRE# {agent.dre} · {agent.brokerage} · Equal Housing Opportunity</p>
            <p>{agent.address}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
