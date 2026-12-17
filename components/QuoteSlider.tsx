"use client";

import { useEffect, useState } from "react";

type Q = { author: string; text: string };

/** One large serif quote at a time, with dash buttons to switch. */
export default function QuoteSlider({ quotes }: { quotes: Q[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), 9000);
    return () => clearInterval(t);
  }, [quotes.length, i]);

  // The first sentence is the headline quote; the rest is shown smaller underneath.
  const split = (t: string) => {
    const m = t.match(/^([^]+?[.!?])\s+([^]*)$/);
    return m && m[1].length > 25 ? [m[1], m[2]] : [t, ""];
  };

  return (
    <div className="mx-auto max-w-[880px] text-center">
      <div className="grid">
        {quotes.map((q, n) => {
          const [head, rest] = split(q.text);
          return (
            <figure key={n} aria-hidden={n !== i} className={`col-start-1 row-start-1 transition-opacity duration-700 ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <blockquote>
                <p className="display-light text-[28px] leading-[1.18] md:text-[44px]">&ldquo;{head}&rdquo;</p>
                {rest && <p className="mx-auto mt-6 line-clamp-3 max-w-[620px] text-[15px] leading-relaxed font-light text-muted">{rest}</p>}
              </blockquote>
              <figcaption className="cond mt-7 text-[12px] text-muted">{q.author} · Client</figcaption>
            </figure>
          );
        })}
      </div>
      <div className="mt-10 flex justify-center gap-3">
        {quotes.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Review ${n + 1}`} className="py-3">
            <span className={`block h-px w-7 transition-colors ${n === i ? "bg-charcoal" : "bg-charcoal/25"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
