"use client";

import { useState } from "react";
import { agent } from "@/lib/site";

// Dark-band form with underline-only fields. The site is static, so it opens the visitor's email app.
export default function LineContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = [...new FormData(e.currentTarget).entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${agent.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const L = ({ t, children, wide }: { t: string; children: React.ReactNode; wide?: boolean }) => (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="cond text-[11px] text-white/60">{t}</span>
      {children}
    </label>
  );
  return (
    <form onSubmit={submit} className="grid gap-x-6 gap-y-7 sm:grid-cols-[1.4fr_1fr]">
      <L t="Name"><input name="Name" required className="line-field" /></L>
      <L t="Phone"><input name="Phone" type="tel" className="line-field" /></L>
      <L t="Email" wide><input name="Email" type="email" required className="line-field" /></L>
      <L t="I'm interested in" wide>
        <select name="Interested in" className="line-field" defaultValue="Selling my home">
          {["Selling my home", "Buying a home", "Both", "Just curious what my home is worth"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </L>
      <L t="Message" wide><textarea name="Message" rows={3} className="line-field resize-none" /></L>
      <button className="cond min-h-[56px] bg-stone text-[15px] font-semibold !tracking-[0.19em] text-charcoal transition-colors hover:bg-white sm:col-span-2">Send message</button>
      <p className="text-[12px] leading-relaxed text-white/50 sm:col-span-2">
        By sending, you agree to be contacted by {agent.name} by phone, text or email about real estate. Reply &lsquo;stop&rsquo; to opt out.
        {sent && <span className="mt-2 block text-white/80">Thank you. Kristin will be in touch shortly.</span>}
      </p>
    </form>
  );
}
