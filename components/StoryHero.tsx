"use client";

import { useEffect, useRef, useState } from "react";
import { about, agent, tel } from "@/lib/site";
import { SqButton } from "./ui";

type Frame = { src: string; label: string };

// Free Pexels stock clip (Hamza Awan, Pexels licence): drone pass over a modern home.
// Re-encoded locally with every frame a keyframe so scroll-scrubbing is smooth.
const VIDEO = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/video/hero-scrub.mp4`;
const CHAPTERS = ["The Neighborhood", "The Approach", "The Home", "Your Next Move"];

/** Pinned hero: scrolling scrubs the video and fills the four chapter bars. */
export default function StoryHero({ frames, caption, href }: { frames: Frame[]; caption: string; href: string }) {
  const wrap = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [p, setP] = useState(0);
  const [ready, setReady] = useState(false);

  // Download the whole clip first (blob URL) so seeking never waits on the network.
  useEffect(() => {
    const v = vid.current; if (!v) return;
    let url = "", off = false;
    const ok = () => setReady(true);
    v.addEventListener("loadeddata", ok);
    fetch(VIDEO)
      .then((r) => r.blob())
      .then((b) => { if (off) return; url = URL.createObjectURL(b); v.src = url; v.load(); })
      .catch(() => { if (!off) { v.src = VIDEO; } });
    return () => { off = true; v.removeEventListener("loadeddata", ok); if (url) URL.revokeObjectURL(url); };
  }, []);

  useEffect(() => {
    const el = wrap.current, v = vid.current;
    if (!el || !v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0, shown = 0, raf = 0, busy = false;
    const done = () => { busy = false; };
    v.addEventListener("seeked", done);
    v.pause();
    const read = () => {
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - innerHeight;
      target = Math.min(1, Math.max(0, -r.top / (span || 1)));
    };
    const tick = () => {
      shown += (target - shown) * 0.1; // ease toward the scroll position
      if (Math.abs(target - shown) > 0.0005) setP(shown);
      const t = shown * ((v.duration || 0) - 0.05);
      // Only ask for a new frame once the last one has been drawn.
      if (!reduce && !busy && v.duration && Math.abs(v.currentTime - t) > 1 / 60) {
        busy = true;
        v.currentTime = t;
      }
      raf = requestAnimationFrame(tick);
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    raf = requestAnimationFrame(tick);
    return () => { v.removeEventListener("seeked", done); removeEventListener("scroll", read); removeEventListener("resize", read); cancelAnimationFrame(raf); };
  }, []);

  const jump = (n: number) => {
    const el = wrap.current; if (!el) return;
    const span = el.offsetHeight - innerHeight;
    scrollTo({ top: el.offsetTop + span * (n / CHAPTERS.length) + 2, behavior: "smooth" });
  };
  const active = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));

  return (
    <section ref={wrap} className="relative h-[400svh] bg-charcoal text-white">
      <div className="sticky top-0 isolate h-[100svh] w-full overflow-hidden">
        {/* Until the clip is ready, the listing photos change with the scroll instead. */}
        {frames.map((f, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={f.src}
            src={f.src}
            alt={n === 0 ? caption : ""}
            className={`absolute inset-0 -z-30 h-full w-full object-cover transition-opacity duration-700 ${n === Math.min(frames.length - 1, Math.floor(p * frames.length)) ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <video
          ref={vid}
          muted
          playsInline
          preload="auto"
          aria-hidden
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(26,24,21,.72)_0%,rgba(26,24,21,.25)_34%,rgba(26,24,21,.3)_58%,rgba(26,24,21,.88)_100%)]" aria-hidden />

        <div className="mx-auto flex h-full max-w-[1360px] flex-col justify-end px-5 pt-36 pb-8 md:px-10">
          <div className="rise mx-auto max-w-[1080px] text-center" style={{ opacity: 1 - Math.max(0, p - 0.7) / 0.3 }}>
            <p className="cond text-[13px] text-white/80 md:text-[14px]">{agent.brokerage} · Top 1% of agents in the U.S.</p>
            <h1 className="display-light text-scrim mt-5 text-[42px] leading-[1.05] md:text-[clamp(56px,6vw,90px)]">
              Burbank&rsquo;s <em>Trusted</em><br className="hidden md:block" /> Local Expert.
            </h1>
            <p className="text-scrim-sm mx-auto mt-6 max-w-[540px] text-[16px] leading-relaxed font-light text-white/85">
              Kristin Neithercut at {agent.brokerage}. {about.intro}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <SqButton href="/home-valuation" tone="stone">What&rsquo;s my home worth?</SqButton>
              <SqButton href="/contact" tone="line-light">Talk to Kristin</SqButton>
            </div>
          </div>

          <div className="rise mt-16 flex flex-col gap-3 border-t border-white/25 pt-5 md:flex-row md:items-center md:justify-between" style={{ animationDelay: "300ms" }}>
            <a href={href} className="cond text-[12px] text-white/85 hover:text-white">Featured: {caption}</a>
            <a href={tel} className="cond text-[12px] text-white/85 hover:text-white">Call {agent.phone}</a>
          </div>
          <ol className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 md:grid-cols-4">
            {CHAPTERS.map((label, n) => {
              const fill = Math.min(1, Math.max(0, p * CHAPTERS.length - n));
              return (
                <li key={label}>
                  <button onClick={() => jump(n)} className="cond block w-full text-left text-[12px]">
                    <span className="relative block h-[2px] bg-white/25" aria-hidden>
                      <span className="absolute inset-y-0 left-0 bg-white" style={{ width: `${fill * 100}%` }} />
                    </span>
                    <span className={`mt-3 flex gap-3 transition-colors ${n === active ? "text-white" : "text-white/55 hover:text-white/80"}`}>
                      <span className="font-serif text-[15px] font-light !tracking-normal">{String(n + 1).padStart(2, "0")}</span>{label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
