import type { MetadataRoute } from "next";
import { services, servicePath } from "@/content/services";
import { posts, webinars, ebooks } from "@/content/resources";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  const staticPages = [
    "/", "/vi-leverer", "/tjenesteavtaler", "/fagstoff", "/nyhetsbrev", "/sjekkliste-datasikkerhet",
    "/blogg-artikler", "/webinarer-og-opptak", "/eboker-og-guider", "/aktuelt/sponsor-og-samarbeid",
    "/om-oss", "/it-support", "/kontakt-oss", "/english", "/personvernerklring", "/partnere", "/kundereferanser",
    "/salgsbetingelser", "/gdpr", "/code-of-conduct", "/supplier-code-of-conduct", "/apenhetsloven-garnes-data", "/faq-ofte-stilte-sporsmal",
  ];
  return [
    ...staticPages.map((p) => ({ url: u(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: u(servicePath(s)), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: u(`/blogg-artikler/${p.slug}`), lastModified: p.date, priority: 0.5 })),
    ...webinars.map((p) => ({ url: u(`/webinarer-og-opptak/${p.slug}`), lastModified: p.date, priority: 0.4 })),
    ...ebooks.map((p) => ({ url: u(`/eboker-og-guider/${p.slug}`), lastModified: p.date, priority: 0.4 })),
  ];
}
