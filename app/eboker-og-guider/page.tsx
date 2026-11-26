import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { ResourceGrid } from "@/components/fagstoff/ResourceGrid";
import { ebooks } from "@/content/resources";

export const metadata: Metadata = {
  title: "Ebøker og guider",
  description: "Gratis e-bøker fra IT-ekspertene i Garnes Data: Copilot, Teams, Word, Google Workspace, Adobe og phishing – med tips du kan bruke med en gang.",
  alternates: { canonical: "/eboker-og-guider" },
};

export default function Eboker() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }, { label: "Ebøker og guider", href: "/eboker-og-guider" }]}
        eyebrow="Ebøker og guider"
        title="Kunnskap er alt – styrk ferdighetene dine"
        lead="E-bøker laget av IT-ekspertene i Garnes Data, med nyttige tips og tiltak du enkelt kan sette i gang med."
        icon="ebook"
        color="#1FAE7A"
      />
      <div className="mt-4"><ResourceGrid items={ebooks} base="/eboker-og-guider" kind="ebok" color="#1FAE7A" /></div>
    </div>
  );
}
