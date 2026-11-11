// All site content comes from content.json, generated from the captured kristinneithercut.com
// by ../../_tools/site_content.py. Nothing in that file is written by hand.
// local-map.json (from ../../_tools/localize.py) points every image and the hero film at the
// web-sized copies in /public, so the site does not depend on her old site's CDNs.
import raw from "./content.json";
import localMap from "./local-map.json";
import { asset } from "./base-path";

const LOCAL = localMap as Record<string, string>;
/** Local copy of a captured media URL (with the GitHub Pages prefix), or the original if not downloaded. */
export const media = (url: string) => (LOCAL[url] ? asset(LOCAL[url]) : url);

const content = {
  ...raw,
  agent: { ...raw.agent, portrait: media(raw.agent.portrait), headshot: media(raw.agent.headshot), videoPoster: media(raw.agent.videoPoster), video: media(raw.agent.video) },
  listings: raw.listings.map((l) => ({ ...l, photos: l.photos.map(media) })),
  neighborhoods: raw.neighborhoods.map((n) => ({ ...n, image: media(n.image) })),
  events: raw.events.map((e) => ({ ...e, image: e.image ? media(e.image) : "" })),
};

export type Listing = (typeof content.listings)[number];
export type Neighborhood = (typeof content.neighborhoods)[number];

export const { agent, about, testimonials, guides, neighborhoods, events, concierge, listings } = content;

export const getListing = (slug: string) => listings.find((l) => l.slug === slug);
export const getNeighborhood = (slug: string) => neighborhoods.find((n) => n.slug === slug);
export const listingsIn = (name: string) =>
  listings.filter((l) => l.city === name || l.neighborhood === name);

export const tel = `tel:${agent.phone.replace(/\D/g, "")}`;
export const mailto = `mailto:${agent.email}`;

// Numbers as stated in Kristin's own bio and homepage
export const STATS = [
  { n: "500+", t: "sale transactions" },
  { n: "$500M+", t: "in sales" },
  { n: "Top 1%", t: "of agents in the U.S." },
];

export const sold = listings.filter((l) => l.status === "Sold");
export const active = listings.filter((l) => l.active);

// Photos from her current site's media library, by id (served from the local copy once downloaded)
export const lp = (id: string) =>
  media(`https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1800/https://media-production.lp-cdn.com/media/${id}`);
