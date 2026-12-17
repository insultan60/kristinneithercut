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
      <div className="absolute inset-0 -z-10 bg-charcoal/55" />
      <div className="mx-auto flex min-h-[72svh] max-w-[1500px] flex-col items-center justify-center px-5 pt-40 pb-20 text-center md:px-10">
        <nav aria-label="Breadcrumb" className="rise cond flex flex-wrap items-center justify-center gap-2 text-[12px] text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map(([l, h]) => (
            <span key={h} className="flex items-center gap-2">
              <span className="opacity-50">/</span>
              <Link href={h} className="hover:text-white">{l}</Link>
            </span>
          ))}
        </nav>
        {eyebrow && <Eyebrow tone="light" className="rise mt-8 justify-center">{eyebrow}</Eyebrow>}
        <h1 className="display display-light rise mt-6 max-w-5xl text-[42px] md:text-[68px] lg:text-[84px]" style={{ animationDelay: "120ms" }}>
          {title} {italic && <em>{italic}</em>}
        </h1>
        {intro && <p className="rise mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed font-light text-white/85 md:text-[18px]" style={{ animationDelay: "220ms" }}>{intro}</p>}
        {children && <div className="rise mt-10 flex flex-wrap justify-center gap-3 [&>*]:justify-center" style={{ animationDelay: "300ms" }}>{children}</div>}
      </div>
    </section>
  );
}
