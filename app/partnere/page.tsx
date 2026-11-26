import type { Metadata } from "next";
import Image from "next/image";
import { HubHero } from "@/components/fagstoff/HubHero";
import { Cell } from "@/components/ui/Cell";
import { partners } from "@/content/site";

export const metadata: Metadata = {
  title: "Våre partnere",
  description: "Garnes Data samarbeider med partnere som oppfyller våre krav og gjenspeiler våre verdier innen etikk, teknologiglede, sikkerhet og funksjon.",
  alternates: { canonical: "/partnere" },
};

export default function Partnere() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Våre partnere", href: "/partnere" }]}
        eyebrow="Partnere"
        title="Partnere som deler verdiene våre"
        lead="Vi samarbeider med en rekke gode partnere som oppfyller kravene våre og gjenspeiler verdiene våre innen etikk, teknologiglede, sikkerhet og funksjon."
        icon="people"
        color="#F68520"
      />
      <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {partners.map((p) => (
          <li key={p.name}>
            <Cell className="flex aspect-[4/3] flex-col items-center justify-center gap-4 p-7">
              <Image src={p.logo} alt={p.name} width={p.w} height={p.h} className="max-h-16 w-auto object-contain" />
              <p className="text-center text-sm font-medium text-ink-mute">{p.name}</p>
            </Cell>
          </li>
        ))}
      </ul>
    </div>
  );
}
