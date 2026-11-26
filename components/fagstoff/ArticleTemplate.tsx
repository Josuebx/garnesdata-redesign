import Image from "next/image";
import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Blocks } from "@/components/ui/Blocks";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Kube } from "@/components/kube/Kube";
import { ArrowUpRight } from "@/components/ui/icons";
import { LiteYouTube } from "./LiteYouTube";
import { formatDate, readingTime, type Article } from "@/content/resources";
import { site } from "@/content/site";

type Kind = "blogg" | "webinar" | "ebok";
const meta: Record<Kind, { label: string; href: string; color: string }> = {
  blogg: { label: "IT-bloggen", href: "/blogg-artikler", color: "#F68520" },
  webinar: { label: "Webinarer og opptak", href: "/webinarer-og-opptak", color: "#4C8DFF" },
  ebok: { label: "Ebøker og guider", href: "/eboker-og-guider", color: "#1FAE7A" },
};

export function ArticleTemplate({ a, kind, related }: { a: Article; kind: Kind; related: Article[] }) {
  const k = meta[kind];
  const base = k.href;
  const ld = {
    "@context": "https://schema.org",
    "@type": kind === "blogg" ? "BlogPosting" : "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    image: a.image,
    author: { "@type": "Organization", name: "Garnes Data" },
    publisher: { "@type": "Organization", name: "Garnes Data", logo: { "@type": "ImageObject", url: `${site.url}/brand/garnes-data-logo.svg` } },
    mainEntityOfPage: `${site.url}${base}/${a.slug}`,
  };
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumbs items={[{ label: "Fagstoff", href: "/fagstoff" }, { label: k.label, href: base }, { label: a.title.length > 48 ? a.title.slice(0, 46) + "…" : a.title, href: `${base}/${a.slug}` }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="flex flex-col p-7 sm:p-10 lg:col-span-7 lg:p-12" aria-label={a.title}>
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-ink-mute uppercase">
            <span className="h-2 w-2 rounded-full" style={{ background: k.color }} />
            {a.categories.join(" · ")} · {formatDate(a.date)} · {readingTime(a)} min lesing
          </p>
          <BlurHeading text={a.title} className="mt-5 text-[2rem] leading-[1.08] sm:text-[2.7rem] lg:text-[3rem]" />
          <p className="mt-5 max-w-[60ch] text-[1.06rem] leading-relaxed text-ink-soft">{a.description}</p>
          {(a.download || kind === "ebok") && a.download && (
            <div className="mt-auto pt-8">
              <Button href={a.download} icon="download" size="lg">Last ned e-boken (PDF)</Button>
            </div>
          )}
        </Cell>
        <Cell tilt={false} className="relative min-h-[260px] overflow-hidden lg:col-span-5">
          {kind === "webinar" && a.youtube ? (
            <div className="p-3"><LiteYouTube id={a.youtube} title={a.title} /></div>
          ) : (
            <Image src={a.image} alt="" fill priority sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          )}
        </Cell>

        <Cell tilt={false} as="article" className="p-7 sm:p-10 lg:col-span-8 lg:p-14">
          <Blocks blocks={a.blocks} />
        </Cell>

        <aside className="grid content-start gap-4 lg:col-span-4">
          <Cell className="p-7" style={{ background: "color-mix(in srgb, var(--color-brand) 14%, white)" }}>
            <Kube name="people" color="#F68520" size="md" />
            <p className="mt-4 font-display text-[1.35rem] leading-tight font-semibold">Spørsmål om IT? Snakk med en rådgiver.</p>
            <p className="mt-2 text-sm text-ink-soft">{site.hours} · {site.phone}</p>
            <div className="mt-5"><Button href="/kontakt-oss" className="!h-11">Kontakt oss</Button></div>
          </Cell>
          <Cell className="p-7">
            <p className="font-display text-[1.2rem] font-semibold">Få nyhetsbrevet</p>
            <p className="mt-1 text-sm text-ink-mute">Nyheter om IT, KI og datasikkerhet.</p>
            <NewsletterForm className="mt-4" />
          </Cell>
          {related.length > 0 && (
            <Cell className="p-7">
              <p className="text-sm font-semibold text-ink-mute">Les også</p>
              <ul className="mt-3 grid gap-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`${base}/${r.slug}`} className="group/rel flex items-start justify-between gap-3 rounded-2xl bg-canvas px-4 py-3 text-[0.93rem] font-medium leading-snug">
                      {r.title}
                      <ArrowUpRight size={16} className="mt-0.5 shrink-0 transition-transform duration-500 [transition-timing-function:var(--ease-spring)] group-hover/rel:rotate-45" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Cell>
          )}
        </aside>
      </div>
    </div>
  );
}
