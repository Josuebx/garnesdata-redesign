import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { ResourceGrid } from "@/components/fagstoff/ResourceGrid";
import { webinars } from "@/content/resources";

export const metadata: Metadata = {
  title: "Webinarer og opptak",
  description: "Se opptak av webinarene våre om identitetssikkerhet, passordbehandler, endepunktsbeskyttelse og Adobe Firefly – når det passer deg.",
  alternates: { canonical: "/webinarer-og-opptak" },
};

export default function Webinarer() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }, { label: "Webinarer og opptak", href: "/webinarer-og-opptak" }]}
        eyebrow="Webinarer og opptak"
        title="Lær om sikkerhet og smart teknologi – når det passer deg"
        lead="Se opptak av webinarene våre om datasikkerhet, sikkerhetsverktøy og KI, laget sammen med partnere som WithSecure."
        icon="webinar"
        color="#4C8DFF"
      />
      <div className="mt-4"><ResourceGrid items={webinars} base="/webinarer-og-opptak" kind="webinar" color="#4C8DFF" /></div>
    </div>
  );
}
