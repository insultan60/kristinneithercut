import Link from "next/link";
import { Eyebrow } from "./ui";

// Cinematic banner at the top of every inner page (the header sits over it).
export default function PageHero({
  eyebrow,
  title,
  italic,
  intro,
  image,
  crumbs = [],
  children,
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  intro?: string;
  image?: string;
  crumbs?: [string, string][];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-espresso text-white">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="kenburns absolute inset-0 -z-20 h-full w-full object-cover" />
      )}
      <div className="scrim absolute inset-0 -z-10" />
      <div className="grain absolute inset-0 -z-10" />
      <div className="mx-auto flex min-h-[62svh] max-w-[1500px] flex-col justify-end px-5 pt-40 pb-14 md:px-10 md:pb-20">
        <nav aria-label="Breadcrumb" className="rise flex flex-wrap items-center gap-2 text-[12.5px] text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map(([l, h]) => (
            <span key={h} className="flex items-center gap-2">
              <span className="opacity-50">/</span>
              <Link href={h} className="hover:text-white">{l}</Link>
            </span>
          ))}
        </nav>
        {eyebrow && <Eyebrow tone="light" className="rise mt-8">{eyebrow}</Eyebrow>}
        <h1 className="display text-scrim rise mt-6 max-w-5xl text-[40px] md:text-[64px] lg:text-[76px]" style={{ animationDelay: "120ms" }}>
          {title} {italic && <em>{italic}</em>}
        </h1>
        {intro && <p className="text-scrim-sm rise mt-6 max-w-2xl text-[16px] leading-relaxed text-white/80 md:text-[17px]" style={{ animationDelay: "220ms" }}>{intro}</p>}
        {children && <div className="rise mt-9" style={{ animationDelay: "300ms" }}>{children}</div>}
      </div>
    </section>
  );
}
