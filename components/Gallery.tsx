"use client";

import { useEffect, useState } from "react";

// Rounded mosaic of the first five photos; "View all" opens a full-screen viewer (arrow keys, Esc).
export default function Gallery({ photos, alt }: { photos: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = photos.length;

  useEffect(() => {
    if (open === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % n);
      if (e.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + n) % n);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", on);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", on);
    };
  }, [open, n]);

  if (!n) return null;
  return (
    <>
      <div className="grid h-[62svh] min-h-[400px] grid-cols-4 grid-rows-2 gap-3">
        {photos.slice(0, 5).map((p, i) => (
          <button
            key={p}
            onClick={() => setOpen(i)}
            className={`img-zoom relative overflow-hidden rounded-[22px] bg-sand ${i === 0 ? "col-span-4 row-span-2 md:col-span-2" : "hidden md:block"}`}
            aria-label={`Open photo ${i + 1} of ${n}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p} alt={i === 0 ? alt : ""} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
            {i === Math.min(4, n - 1) && (
              <span className="absolute right-4 bottom-4 rounded-full bg-white/95 px-5 py-2.5 text-[12px] font-semibold text-ink shadow-lg backdrop-blur">View all {n} photos</span>
            )}
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-espresso-2/97 text-white" role="dialog" aria-modal aria-label="Photo viewer">
          <div className="flex items-center justify-between px-5 py-4 text-sm">
            <span className="tnum text-white/70">{open + 1} / {n}</span>
            <button onClick={() => setOpen(null)} className="rounded-full border border-white/25 px-4 py-2 text-white/85 hover:border-white/70">Close ✕</button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={open} src={photos[open]} alt="" className="fade-up max-h-full max-w-full rounded-xl object-contain" />
            <button onClick={() => setOpen((open - 1 + n) % n)} aria-label="Previous photo" className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/25">←</button>
            <button onClick={() => setOpen((open + 1) % n)} aria-label="Next photo" className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/25">→</button>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-4">
            {photos.map((p, i) => (
              <button key={p} onClick={() => setOpen(i)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg transition ${i === open ? "ring-2 ring-white" : "opacity-50 hover:opacity-100"}`} aria-label={`Photo ${i + 1}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
