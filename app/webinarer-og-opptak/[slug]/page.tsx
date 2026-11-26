import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleTemplate } from "@/components/fagstoff/ArticleTemplate";
import { getWebinar, webinars } from "@/content/resources";

export const dynamicParams = false;
export function generateStaticParams() {
  return webinars.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/webinarer-og-opptak/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getWebinar(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/webinarer-og-opptak/${p.slug}` },
    openGraph: { title: p.title, description: p.description, images: [p.image] },
  };
}

export default async function Item({ params }: PageProps<"/webinarer-og-opptak/[slug]">) {
  const { slug } = await params;
  const p = getWebinar(slug);
  if (!p) notFound();
  return <ArticleTemplate a={p} kind="webinar" related={webinars.filter((x) => x.slug !== p.slug).slice(0, 4)} />;
}
