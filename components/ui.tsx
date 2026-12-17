import Link from "next/link";
import type { ReactNode } from "react";

/** Section label: index number, hairline, tracked caption. */
export function Eyebrow({ children, index, tone = "dark", className = "" }: { children: ReactNode; index?: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <p className={`cond flex items-center gap-3 text-[13px] font-semibold !tracking-[0.22em] ${tone === "light" ? "text-white/75" : "text-muted"} ${className}`}>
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
      className={`cond inline-flex min-h-[58px] items-center justify-center gap-2 bg-charcoal px-8 text-[15px] font-semibold !tracking-[0.19em] whitespace-nowrap text-white ring-1 ring-white/0 transition-colors duration-300 hover:bg-olive ${className}`}
    >
      {children}
    </A>
  );
}

/** Secondary action: neutral outline. */
export function GhostButton({ href, children, tone = "dark", className = "" }: { href: string; children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  const palette =
    tone === "light"
      ? "border-white/70 text-white hover:bg-white hover:text-charcoal"
      : "border-charcoal/40 text-charcoal hover:bg-charcoal hover:text-white";
  return (
    <A href={href} className={`cond inline-flex min-h-[58px] items-center justify-center gap-2 border px-8 text-[15px] font-semibold !tracking-[0.19em] whitespace-nowrap transition-colors duration-300 ${palette} ${className}`}>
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
      <h2 className={`display display-light mt-7 text-[34px] md:text-[52px] ${tone === "light" ? "text-white" : "text-ink"}`}>
        {title} {italic && <em>{italic}</em>}
      </h2>
      {lead && <p className={`mt-6 text-[15.5px] leading-relaxed md:text-[16.5px] ${tone === "light" ? "text-white/70" : "text-muted"} ${c ? "mx-auto max-w-2xl" : ""}`}>{lead}</p>}
    </div>
  );
}

/** Square condensed-caps button (G&G-style restyle of the homepage). */
export function SqButton({ href, children, tone = "dark", className = "" }: { href: string; children: ReactNode; tone?: "dark" | "stone" | "line-light" | "line-dark"; className?: string }) {
  const t = {
    dark: "bg-charcoal text-white hover:bg-[#1b1916]",
    stone: "bg-stone text-charcoal hover:bg-white",
    "line-light": "border border-white/70 text-white hover:bg-white hover:text-charcoal",
    "line-dark": "border border-charcoal/40 text-charcoal hover:bg-charcoal hover:text-white",
  }[tone];
  return (
    <A href={href} className={`cond inline-flex min-h-[58px] items-center justify-center px-8 text-[15px] !tracking-[0.19em] font-semibold whitespace-nowrap transition-colors duration-300 ${t} ${className}`}>
      {children}
    </A>
  );
}

/** Tracked caps text link with a sliding arrow. */
export function TLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <A href={href} className={`tlink cond group inline-flex items-center gap-3 text-[14px] ${className}`}>
      {children}<i aria-hidden className="not-italic transition-transform duration-300 group-hover:translate-x-1.5">→</i>
    </A>
  );
}
