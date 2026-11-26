import type { Metadata } from "next";
import { DocPage } from "@/components/ui/DocPage";
import { docs } from "@/content/resources";

export const metadata: Metadata = {
  title: "Personvernerklæring",
  description: "Slik behandler Garnes Data personopplysninger – formål, behandlingsgrunnlag, lagring og dine rettigheter.",
  alternates: { canonical: "/personvernerklring" },
};

export default function Personvern() {
  return <DocPage title="Personvernerklæring" href="/personvernerklring" blocks={docs["personvernerklring"].blocks} />;
}
