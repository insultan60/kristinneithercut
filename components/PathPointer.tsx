"use client";

import { useEffect } from "react";

/** Records where the cursor enters/leaves a `.path` panel so its photo circle opens (and closes) from that spot. */
export default function PathPointer() {
  useEffect(() => {
    const set = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(".path") as HTMLElement | null;
      if (!el || el.contains(e.relatedTarget as Node | null)) return; // only on entering/leaving the panel
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    document.addEventListener("mouseover", set);
    document.addEventListener("mouseout", set);
    return () => { document.removeEventListener("mouseover", set); document.removeEventListener("mouseout", set); };
  }, []);
  return null;
}
