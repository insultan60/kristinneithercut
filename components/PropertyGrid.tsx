"use client";

import { useMemo, useState } from "react";
import type { Listing } from "@/lib/site";
import ListingCard from "./ListingCard";

const TABS = [
  ["All", () => true],
  ["For Sale", (l: Listing) => l.active && l.kind === "sale"],
  ["For Lease", (l: Listing) => l.active && l.kind === "rent"],
  ["Sold", (l: Listing) => l.status === "Sold"],
  ["Leased", (l: Listing) => l.status === "Leased"],
] as const;

// Tabbed property grid. `limit` caps what is shown (homepage); `paged` adds "Load more" (properties page).
export default function PropertyGrid({
  listings,
  limit,
  paged = false,
  search = false,
}: {
  listings: Listing[];
  limit?: number;
  paged?: boolean;
  search?: boolean;
}) {
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(limit ?? 12);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return listings
      .filter(TABS[tab][1] as (l: Listing) => boolean)
      .filter((l) => !s || `${l.street} ${l.city} ${l.zip} ${l.mls} ${l.neighborhood}`.toLowerCase().includes(s));
  }, [listings, tab, q]);

  const count = (i: number) => listings.filter(TABS[i][1] as (l: Listing) => boolean).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2.5" role="tablist">
          {TABS.map(([label], i) =>
            count(i) ? (
              <button
                key={label}
                role="tab"
                aria-selected={tab === i}
                onClick={() => { setTab(i); setShown(limit ?? 12); }}
                className={`rounded-full border px-5 py-2.5 text-[13px] font-medium transition ${
                  tab === i ? "border-ink bg-ink text-white" : "border-ink/20 text-ink hover:border-ink"
                }`}
              >
                {label}
                {paged && <span className={`ml-2 text-[11px] ${tab === i ? "text-white/70" : "text-muted"}`}>{count(i)}</span>}
              </button>
            ) : null,
          )}
        </div>
        {search && (
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search address, city, ZIP or MLS #"
            aria-label="Search properties"
            className="w-full rounded-full border border-ink/20 bg-white px-5 py-3 text-sm outline-none placeholder:text-muted focus:border-ink sm:w-96"
          />
        )}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 lg:grid-cols-3">
        {list.slice(0, shown).map((l, i) => (
          <ListingCard key={l.slug} l={l} priority={i < 2} />
        ))}
      </div>
      {!list.length && <p className="mt-12 text-muted">No properties match that search.</p>}

      {paged && shown < list.length && (
        <div className="mt-16 text-center">
          <button onClick={() => setShown(shown + 12)} className="rounded-full border border-ink/25 px-8 py-4 text-[13px] font-semibold transition hover:border-ink hover:bg-ink hover:text-white">
            Load more <span className="text-muted">({list.length - shown} more)</span>
          </button>
        </div>
      )}
    </div>
  );
}
