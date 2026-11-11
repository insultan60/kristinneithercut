"use client";

import { useState } from "react";
import { STATS, about, agent, tel } from "@/lib/site";
import { CtaButton, Eyebrow, GhostButton } from "./ui";

// Her own homepage film behind a cinematic scrim and film grain. The headline is her tagline.
export default function Hero() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-espresso">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={agent.videoPoster} alt="" className="kenburns absolute inset-0 -z-20 h-full w-full object-cover" />
      <video
        className={`kenburns absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1800ms] motion-reduce:hidden ${playing ? "opacity-100" : "opacity-0"}`}
        poster={agent.videoPoster}
        autoPlay
        muted
        loop
        playsInline
        onPlaying={() => setPlaying(true)}
        aria-hidden
      >
        <source src={agent.video} type="video/mp4" />
      </video>
      <div className="scrim absolute inset-0 -z-10" aria-hidden />
      <div className="grain absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-between gap-12 px-5 pt-32 pb-10 md:px-10 md:pt-40 md:pb-14">
        <div className="rise">
          <Eyebrow tone="light">{agent.name} | {agent.brokerage}</Eyebrow>
          <h1 className="display text-scrim mt-8 max-w-[15ch] text-[40px] text-white md:text-[58px] lg:text-[clamp(56px,4.5vw,80px)]">
            <em>Trusted Local Expert</em> in Burbank, Toluca Lake, Studio City and Surrounding Areas
          </h1>
          <p className="text-scrim-sm mt-7 max-w-xl text-[15.5px] leading-relaxed text-white/85 md:text-[17px]">{about.intro}</p>
        </div>

        <div className="rise flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between" style={{ animationDelay: "320ms" }}>
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaButton href="/contact">Book a Consultation</CtaButton>
              <GhostButton href="/home-valuation" tone="light">Get Your Home Value</GhostButton>
            </div>
            <p className="text-scrim-sm mt-4 text-[13px] text-white/70">
              Call Kristin directly at{" "}
              <a href={tel} className="font-semibold text-white underline-offset-4 hover:underline">{agent.phone}</a>
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
            {STATS.map((s) => (
              <div key={s.t} className="bg-espresso/40 px-5 py-4 md:px-7">
                <dt className="font-serif text-[26px] leading-none text-white md:text-[32px]">{s.n}</dt>
                <dd className="mt-2 text-[11.5px] leading-snug text-white/65">{s.t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
