import Link from "next/link";
import type { ReactNode } from "react";

/** Section label: index number, hairline, tracked caption. */
export function Eyebrow({ children, index, tone = "dark", className = "" }: { children: ReactNode; index?: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] uppercase ${tone === "light" ? "text-white/75" : "text-muted"} ${className}`}>
      {index && <span className="tnum">{index}</span>}
      <span className="h-px w-8 bg-current opacity-40" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

const isExternal = (h: string) => /^(https?:|tel:|mailto:)/.test(h);

function A({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return isExternal(href) ? <a href={href} className={className}>{children}</a> : <Link href={href} className={className}>{children}</Link>;
}

/** Primary action: the only place terracotta is used. */
export function CtaButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <A
      href={href}
      className={`btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-clay px-7 py-4 text-[13px] font-semibold tracking-wide whitespace-nowrap text-white transition-colors duration-300 hover:bg-clay-2 ${className}`}
    >
      {children}
    </A>
  );
}

/** Secondary action: neutral outline. */
export function GhostButton({ href, children, tone = "dark", className = "" }: { href: string; children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  const palette =
    tone === "light"
      ? "border-white/35 text-white hover:border-white/80 hover:bg-white/10"
      : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white";
  return (
    <A href={href} className={`inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-300 ${palette} ${className}`}>
      {children}
    </A>
  );
}

/** Centred section heading: eyebrow, serif title with an italic phrase, optional lead. */
export function SectionHead({ index, eyebrow, title, italic, lead, tone = "dark", align = "center" }: {
  index?: string; eyebrow: string; title: string; italic?: string; lead?: string; tone?: "dark" | "light"; align?: "center" | "left";
}) {
  const c = align === "center";
  return (
    <div className={c ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <Eyebrow index={index} tone={tone} className={c ? "justify-center" : ""}>{eyebrow}</Eyebrow>
      <h2 className={`display mt-7 text-[34px] md:text-[52px] ${tone === "light" ? "text-white" : "text-ink"}`}>
        {title} {italic && <em>{italic}</em>}
      </h2>
      {lead && <p className={`mt-6 text-[15.5px] leading-relaxed md:text-[16.5px] ${tone === "light" ? "text-white/70" : "text-muted"} ${c ? "mx-auto max-w-2xl" : ""}`}>{lead}</p>}
    </div>
  );
}
