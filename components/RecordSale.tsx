"use client";

import { useState } from "react";
import Link from "next/link";

type Row = [string, string];

/** Dark band telling the story of one record sale, with a photo toggle. */
export default function RecordSale({ eyebrow, title, price, rows, story, photos, href }: {
  eyebrow: string; title: string; price: string; rows: Row[]; story: string; photos: { label: string; src: string }[]; href: string;
}) {
  const [i, setI] = useState(0);
  return (
    <section className="bg-charcoal px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <p className="cond text-[12px] text-white/60">{eyebrow}</p>
          <h2 className="display-light mt-6 text-[44px] md:text-[68px]">
            {title}, <em>Sold for {price}.</em>
          </h2>
          <dl className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[140px_1fr] gap-4 py-4">
                <dt className="cond text-[12px] text-white/55">{k}</dt>
                <dd className="text-[15px] text-white/90">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-lg text-[15.5px] leading-relaxed text-white/70">{story}</p>
          <Link href={href} className="cond mt-8 inline-block text-[13px] text-white hover:text-[#e0b39b]">
            See the home <span aria-hidden>→</span>
          </Link>
        </div>
        <div>
          <div className="relative aspect-[4/3] overflow-hidden">
            {photos.map((p, n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={n === 0 ? `${title}, ${p.label}` : ""} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            {photos.map((p, n) => (
              <button key={p.label} onClick={() => setI(n)} className={`cond border px-4 py-2 text-[12px] transition-colors ${n === i ? "border-white bg-white text-charcoal" : "border-white/30 text-white/70 hover:border-white/70"}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
