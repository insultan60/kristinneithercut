"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { agent, neighborhoods, tel } from "@/lib/site";
import { IconPhone } from "./Icons";

const NAV = [
  ["Properties", "/properties"],
  ["About", "/about"],
  ["Neighborhoods", "/neighborhoods"],
  ["Buyers", "/buyers"],
  ["Sellers", "/sellers"],
  ["Testimonials", "/testimonials"],
] as const;

const DRAWER: [string, [string, string][]][] = [
  ["Explore", [["Home", "/"], ["Properties", "/properties"], ["About Kristin", "/about"], ["Testimonials", "/testimonials"], ["Community Events", "/community-events"]]],
  ["Resources", [["Buyer's Guide", "/buyers"], ["Seller's Guide", "/sellers"], ["Compass Concierge", "/compass-concierge"], ["Home Valuation", "/home-valuation"], ["Contact", "/contact"]]],
  ["Neighborhoods", neighborhoods.map((n) => [n.name, `/neighborhoods/${n.slug}`] as [string, string])],
];

// Dark bar in the Brandon v2 style: wordmark left, links centre, phone + CTA + MENU drawer right.
// Transparent over the hero until the page scrolls.
export default function SiteHeader() {
  const path = usePathname().replace(/\/+$/, "") || "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > (window.location.pathname.replace(/\/+$/, "") === "" ? window.innerHeight * 0.6 : 30));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const home = true; // G&G-style bar on every page
  const light = scrolled; // solid white bar once scrolled
  const isActive = (h: string) => path === h || path.startsWith(`${h}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
          light ? "bg-white text-charcoal shadow-[0_1px_0_#d8d8cf]" : home && !scrolled ? "bg-charcoal md:bg-transparent md:bg-gradient-to-b md:from-charcoal/55 md:to-transparent text-white" : "text-white"} ${
          light || (home && !scrolled) ? "" : scrolled ? "bg-espresso/95 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "bg-gradient-to-b from-espresso/60 to-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 transition-[height] duration-500 md:px-10 h-[68px] ${scrolled ? "md:h-[76px]" : "md:h-[92px]"}`}>
          <Link href="/" className="flex flex-col leading-none" aria-label={`${agent.name}, home`}>
            {/* Kristin's own KN | Compass logo: black on the white bar, white over photos */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/logo-${light ? "black" : "white"}.png`} alt={`${agent.name}, Compass`} width={960} height={232} className="h-9 w-auto sm:h-11 md:h-[62px]" />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={home
                  ? `cond relative px-3.5 py-2 text-[13px] after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100 ${light ? "text-charcoal" : "text-white"}`
                  : `relative px-4 py-2 text-[13.5px] font-medium transition-colors ${isActive(href) ? "bg-white/10 text-white" : "text-white/80 hover:text-white"}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={tel} className={`hidden items-center gap-2 text-[13.5px] font-medium lg:flex ${light ? "text-charcoal/80 hover:text-charcoal" : "text-white/85 hover:text-white"}`}>
              <IconPhone className="h-4 w-4" /> {agent.phone}
            </a>
            <Link href="/contact" className={home ? "cond hidden bg-charcoal px-6 py-3.5 text-[14px] font-semibold !tracking-[0.19em] text-white transition hover:bg-[#1b1916] sm:inline-block" : "btn-shimmer hidden bg-clay px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-clay-2 sm:inline-block"}>
              Book a Consultation
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`flex items-center gap-2.5 ${home ? "" : ""} border ${light ? "border-charcoal/30 hover:border-charcoal" : "border-white/30 hover:border-white/70"} px-4 py-2.5 text-[11px] font-semibold tracking-[0.24em] uppercase transition`}
            >
              <span className="flex flex-col gap-[4px]" aria-hidden>
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Side drawer */}
      <div className={`fixed inset-0 z-[60] transition ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <button aria-label="Close menu" onClick={() => setOpen(false)} className={`absolute inset-0 bg-espresso-2/60 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside
          className={`absolute top-0 right-0 flex h-full w-full max-w-[520px] flex-col overflow-y-auto bg-espresso text-white transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
          role="dialog"
          aria-label="Site menu"
        >
          <div className="flex items-center justify-between px-8 py-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/logo-white.png`} alt={`${agent.name}, Compass`} width={960} height={232} className="h-11 w-auto" />
            <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center border border-white/25 text-lg hover:border-white/70" aria-label="Close menu">✕</button>
          </div>
          <div className="grid flex-1 gap-10 px-8 pt-4 pb-10 sm:grid-cols-2">
            {DRAWER.map(([group, links], gi) => (
              <div key={group} className={gi === 0 ? "sm:col-span-2" : ""}>
                <p className="text-[10px] font-semibold tracking-[0.3em] text-white/45 uppercase">{group}</p>
                <ul className={`mt-4 ${gi === 0 ? "space-y-1" : "space-y-2.5"}`}>
                  {links.map(([l, h]) => (
                    <li key={h}>
                      <Link
                        href={h}
                        className={`transition-colors hover:text-[#e0b39b] ${gi === 0 ? "font-serif text-[34px] leading-tight" : "text-[15px] text-white/80"} ${isActive(h) && h !== "/" ? "text-[#e0b39b]" : ""}`}
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 px-8 py-7 text-sm text-white/70">
            <a href={tel} className="block text-lg text-white">{agent.phone}</a>
            <p className="mt-1">{agent.email}</p>
            <p className="mt-1">{agent.address}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
