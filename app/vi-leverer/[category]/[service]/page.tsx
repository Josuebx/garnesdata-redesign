import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/service/ServiceTemplate";
import { findService, services, servicePath } from "@/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter((s) => s.kind === "service").map((s) => ({ category: s.category, service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/vi-leverer/[category]/[service]">): Promise<Metadata> {
  const { category, service } = await params;
  const s = findService(category, service);
  if (!s) return {};
  return {
    title: s.seo.title,
    description: s.seo.description,
    alternates: { canonical: servicePath(s) },
    openGraph: { title: s.seo.title, description: s.seo.description, url: servicePath(s) },
  };
}

export default async function ServicePage({ params }: PageProps<"/vi-leverer/[category]/[service]">) {
  const { category, service } = await params;
  const s = findService(category, service);
  if (!s) notFound();
  return <ServiceTemplate s={s} />;
}
