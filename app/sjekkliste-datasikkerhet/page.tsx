import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { Checklist } from "@/components/fagstoff/Checklist";
import { Cell } from "@/components/ui/Cell";

export const metadata: Metadata = {
  title: "Sjekkliste IT-sikkerhet",
  description: "Sikker eller sårbar? Kryss av i sjekklisten og se hva virksomheten har på plass av IT-sikkerhet – og hva som mangler.",
  alternates: { canonical: "/sjekkliste-datasikkerhet" },
};

export default function Sjekkliste() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }, { label: "Sjekkliste IT-sikkerhet", href: "/sjekkliste-datasikkerhet" }]}
        eyebrow="Gratis sjekkliste"
        title="Sjekkliste for IT-sikkerhet"
        lead="Hvordan fungerer backupen når systemene er nede? Hvem skal egentlig ha admintilgang? Hvordan forholder vi oss til KI? Kryss av for det dere har på plass – så ser du raskt hva som mangler."
        icon="checklist"
        color="#FF6B4A"
        aside={
          <Cell className="flex flex-col justify-between p-7 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-cat-sec) 12%, white)" }}>
            <p className="text-sm font-semibold text-ink/75">Laget av spesialistene</p>
            <p className="font-display text-[1.4rem] leading-snug font-semibold">Garnes Data er spesialister på IT-sikkerhet for små og mellomstore virksomheter – med støtte fra verdensledende sikkerhetseksperter.</p>
          </Cell>
        }
      />
      <div className="mt-8">
        <Checklist />
      </div>
    </div>
  );
}
