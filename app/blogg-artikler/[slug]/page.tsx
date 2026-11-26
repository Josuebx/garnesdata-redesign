import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleTemplate } from "@/components/fagstoff/ArticleTemplate";
import { getPost, posts } from "@/content/resources";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogg-artikler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blogg-artikler/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.description, images: [p.image], publishedTime: p.date },
  };
}

export default async function Post({ params }: PageProps<"/blogg-artikler/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const related = posts.filter((x) => x.slug !== p.slug && x.categories.some((c) => p.categories.includes(c))).slice(0, 4);
  return <ArticleTemplate a={p} kind="blogg" related={related} />;
}
