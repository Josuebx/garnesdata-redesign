import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { Cell } from "@/components/ui/Cell";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SlideIn } from "@/components/ui/SlideIn";
import { Kube } from "@/components/kube/Kube";

export const metadata: Metadata = {
  title: "Nyhetsbrev fra din proaktive IT-partner",
  description: "Hold deg oppdatert på IT, teknologi, KI og datasikkerhet. Meld deg på nyhetsbrevet fra Garnes Data.",
  alternates: { canonical: "/nyhetsbrev" },
};

const perks = [
  { icon: "shield", text: "Nyheter om teknologi, kunstig intelligens, IT og datasikkerhet", color: "#FF6B4A" },
  { icon: "sparkle", text: "Tips, råd og anbefalinger som gjør arbeidsdagen smartere", color: "#B8E62E" },
  { icon: "webinar", text: "Invitasjoner til seminarer og webinarer", color: "#4C8DFF" },
] as const;

export default function Nyhetsbrev() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }, { label: "Nyhetsbrev", href: "/nyhetsbrev" }]}
        eyebrow="Nyhetsbrev"
        title="Nyhetsbrev fra folk som brenner for IT"
        lead="Gjør som over 900 andre og vær ett skritt foran."
        icon="newsletter"
        color="#F68520"
        aside={
          <Cell className="flex flex-col p-7 lg:col-span-4" style={{ background: "#15171A" }}>
            <p className="font-display text-[1.5rem] leading-tight font-semibold text-white">Meld deg på</p>
            <p className="mt-2 text-sm text-white/60">Du kan når som helst melde deg av nyhetsbrevet.</p>
            <NewsletterForm tone="dark" className="mt-auto pt-8" />
          </Cell>
        }
      />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {perks.map((p, i) => (
          <Cell key={p.text} className="flex flex-col p-7">
            <Kube name={p.icon} color={p.color} size="md" />
            <p className="mt-5 font-display text-[1.25rem] leading-snug font-semibold">
              <SlideIn delay={i * 0.06}>{String(i + 1).padStart(2, "0")}</SlideIn>
            </p>
            <p className="mt-1 text-[1.02rem] text-ink-soft">{p.text}</p>
          </Cell>
        ))}
      </div>
    </div>
  );
}
