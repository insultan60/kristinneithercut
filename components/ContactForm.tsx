"use client";

import { useState } from "react";
import { agent } from "@/lib/site";

// The site is static, so the form opens the visitor's email app with the message filled in.
export default function ContactForm({ subject = "Website enquiry", interestDefault = "Selling & Buying", address = false }: { subject?: string; interestDefault?: string; address?: boolean }) {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [...f.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${agent.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "w-full rounded-2xl border border-line bg-cream px-5 py-4 text-[15px] outline-none transition placeholder:text-muted focus:border-ink focus:bg-white";
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-[26px] border border-line bg-white p-6 sm:grid-cols-2 md:p-9">
      <input name="Name" required placeholder="Name" className={field} />
      <input name="Phone" type="tel" placeholder="Phone" className={field} />
      <input name="Email" type="email" required placeholder="Email" className={`${field} sm:col-span-2`} />
      {address && <input name="Property address" required placeholder="Property address" className={`${field} sm:col-span-2`} />}
      <select name="Interested in" defaultValue={interestDefault} className={`${field} sm:col-span-2`}>
        {["Selling & Buying", "Selling", "Buying", "Renting", "Other"].map((o) => <option key={o}>{o}</option>)}
      </select>
      <textarea name="Message" rows={5} placeholder="Your message" className={`${field} resize-none sm:col-span-2`} />
      <p className="text-[12px] leading-relaxed text-muted sm:col-span-2">
        I agree to be contacted by {agent.name} via call, email, and text for real estate services. To opt out, you can reply &lsquo;stop&rsquo; at any time or reply &lsquo;help&rsquo; for assistance. Message and data rates may apply.
      </p>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn-shimmer rounded-full bg-clay px-8 py-4 text-[13px] font-semibold tracking-wide text-white transition hover:bg-clay-2">Send Message</button>
        {sent && <span className="text-sm text-muted">Thank you for your message. I will be in touch with you shortly.</span>}
      </div>
    </form>
  );
}
