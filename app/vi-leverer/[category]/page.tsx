import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/service/ServiceTemplate";
import { findCategoryEntry, services, servicePath } from "@/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter((s) => s.kind === "category").map((s) => ({ category: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/vi-leverer/[category]">): Promise<Metadata> {
  const { category } = await params;
  const s = findCategoryEntry(category);
  if (!s) return {};
  return {
    title: s.seo.title,
    description: s.seo.description,
    alternates: { canonical: servicePath(s) },
    openGraph: { title: s.seo.title, description: s.seo.description, url: servicePath(s) },
  };
}

export default async function CategoryPage({ params }: PageProps<"/vi-leverer/[category]">) {
  const { category } = await params;
  const s = findCategoryEntry(category);
  if (!s) notFound();
  return <ServiceTemplate s={s} />;
}
