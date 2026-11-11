import Link from "next/link";
import type { Listing } from "@/lib/site";
import { IconArrowUR, IconBath, IconBed, IconPin, IconRuler } from "./Icons";

// Rounded card in the Brandon v2 style: photo with a status pill, location caption, address, price, specs.
export default function ListingCard({ l, priority = false }: { l: Listing; priority?: boolean }) {
  return (
    <Link
      href={`/properties/${l.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-white transition-colors duration-300 hover:border-ink/25"
    >
      <div className="img-zoom relative h-[280px] w-full overflow-hidden bg-sand md:h-[320px]">
        {l.photos[0] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={l.photos[0]} alt={`${l.street}, ${l.city}`} loading={priority ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
        )}
        <span className="absolute top-5 left-5 rounded-full bg-white/92 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-ink uppercase backdrop-blur">
          {l.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-7">
        <div>
          <p className="flex items-center gap-2 text-[11.5px] font-medium tracking-[0.16em] text-muted uppercase">
            <IconPin className="h-3.5 w-3.5" /> {l.city}, CA
          </p>
          <h3 className="mt-4 font-serif text-[24px] leading-tight md:text-[26px]">{l.street}</h3>
          <p className="tnum mt-3 font-serif text-[23px] leading-none">{l.price}</p>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-muted">
            {l.beds && <span className="flex items-center gap-1.5"><IconBed className="h-4 w-4 text-taupe" />{l.beds} Bd</span>}
            {l.baths && <span className="flex items-center gap-1.5"><IconBath className="h-4 w-4 text-taupe" />{l.baths} Ba</span>}
            {l.sqft && <span className="flex items-center gap-1.5"><IconRuler className="h-4 w-4 text-taupe" />{l.sqft} Sqft</span>}
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
            <IconArrowUR className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
