import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleTemplate } from "@/components/fagstoff/ArticleTemplate";
import { getEbook, ebooks } from "@/content/resources";

export const dynamicParams = false;
export function generateStaticParams() {
  return ebooks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/eboker-og-guider/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getEbook(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/eboker-og-guider/${p.slug}` },
    openGraph: { title: p.title, description: p.description, images: [p.image] },
  };
}

export default async function Item({ params }: PageProps<"/eboker-og-guider/[slug]">) {
  const { slug } = await params;
  const p = getEbook(slug);
  if (!p) notFound();
  return <ArticleTemplate a={p} kind="ebok" related={ebooks.filter((x) => x.slug !== p.slug).slice(0, 4)} />;
}
