import Link from "next/link";
import { site } from "@/content/site";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Hjem", href: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: `${site.url}${it.href === "/" ? "" : it.href}`,
    })),
  };
  return (
    <nav aria-label="Brødsmuler" className="px-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-mute">
        <li><Link href="/" className="hover:text-ink">Hjem</Link></li>
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-ink/25">/</span>
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-medium text-ink">{it.label}</span>
            ) : (
              <Link href={it.href} className="hover:text-ink">{it.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
