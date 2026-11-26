import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/ui/DocPage";
import { docs } from "@/content/resources";

export const dynamicParams = false;

const titles: Record<string, { title: string; lang?: string; lead?: string }> = {
  salgsbetingelser: { title: "Salgsbetingelser" },
  gdpr: { title: "GDPR og personvern" },
  "code-of-conduct": { title: "Code of conduct", lang: "en" },
  "supplier-code-of-conduct": { title: "Supplier code of conduct" },
  "apenhetsloven-garnes-data": { title: "Åpenhetsloven i Garnes Data" },
  "faq-ofte-stilte-sporsmal": { title: "Ofte stilte spørsmål", lead: "Praktisk informasjon, priser og IT-sikkerhet – svar på det kundene våre oftest lurer på." },
};

export function generateStaticParams() {
  return Object.keys(titles).map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: PageProps<"/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  const t = titles[doc];
  const d = docs[doc];
  if (!t || !d) return {};
  return { title: t.title, description: d.description || undefined, alternates: { canonical: `/${doc}` } };
}

export default async function Doc({ params }: PageProps<"/[doc]">) {
  const { doc } = await params;
  const t = titles[doc];
  const d = docs[doc];
  if (!t || !d) notFound();
  const blocks = d.blocks.filter((b) => !(b.t === "p" && /^\[\*\*[A-ZÆØÅ -]+\*\*\]\(\/faq/.test(b.x)));
  return <DocPage title={t.title} href={`/${doc}`} lead={t.lead} blocks={blocks} lang={t.lang} />;
}
