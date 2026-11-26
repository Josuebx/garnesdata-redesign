import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { Cell } from "@/components/ui/Cell";
import { testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "Kundehistorier og referanser",
  description: "Les kundereferanser fra virksomheter som bruker Garnes Data som IT-partner – IT-drift, support, sikkerhet og rådgivning.",
  alternates: { canonical: "/kundereferanser" },
};

const colors = ["#F68520", "#7A5CFF", "#4C8DFF", "#1FAE7A", "#FF6B4A", "#FFB020"];

export default function Kundereferanser() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Kundereferanser", href: "/kundereferanser" }]}
        eyebrow="Kundereferanser"
        title="Hva kundene våre sier om oss"
        lead="Arkitektkontorer, skoler, klinikker og kulturhus – her er noen av tilbakemeldingene vi er mest stolte av."
        icon="people"
        color="#7A5CFF"
      />
      <div className="mt-4 columns-1 gap-4 md:columns-2 lg:columns-3 [&>*]:mb-4">
        {testimonials.map((t, i) => (
          <Cell key={t.name} href={t.href} accent={colors[i % colors.length]} className="break-inside-avoid p-7 pr-16" aria-label={`Sitat fra ${t.org}`}>
            <span className="font-display text-5xl leading-none" style={{ color: colors[i % colors.length] }} aria-hidden="true">“</span>
            <blockquote className="mt-1 font-display text-[1.25rem] leading-snug font-semibold">{t.quote}</blockquote>
            <p className="mt-5 text-[0.93rem]"><span className="font-semibold">{t.name}</span><span className="text-ink-mute"> · {t.org}</span></p>
            {t.href && <p className="mt-1 text-sm font-medium text-ink-soft">Les kundehistorien</p>}
          </Cell>
        ))}
      </div>
    </div>
  );
}
