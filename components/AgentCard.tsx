import { agent, mailto, tel } from "@/lib/site";
import { IconMail, IconPhone } from "./Icons";
import { CtaButton } from "./ui";

export default function AgentCard({ heading = "Are you interested?", cta = "Schedule a Tour" }: { heading?: string; cta?: string }) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-line bg-white">
      <div className="bg-espresso p-7 text-white">
        <p className="text-[10px] font-semibold tracking-[0.3em] text-white/55 uppercase">{heading}</p>
        <div className="mt-5 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={agent.headshot} alt={agent.name} className="h-16 w-16 rounded-full bg-sand object-cover object-top ring-2 ring-white/20" />
          <div>
            <p className="font-serif text-[22px] leading-tight">{agent.name}</p>
            <p className="mt-1 text-[12.5px] text-white/60">{agent.brokerage} · DRE# {agent.dre}</p>
          </div>
        </div>
      </div>
      <div className="space-y-3 p-7 text-[14.5px]">
        <a href={tel} className="flex items-center gap-3 hover:text-clay"><span className="grid h-9 w-9 place-items-center rounded-full bg-cream-2"><IconPhone className="h-4 w-4" /></span>{agent.phone}</a>
        <a href={mailto} className="flex items-center gap-3 break-all hover:text-clay"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream-2"><IconMail className="h-4 w-4" /></span>{agent.email}</a>
        <CtaButton href="/contact" className="mt-4 w-full">{cta}</CtaButton>
      </div>
    </div>
  );
}
