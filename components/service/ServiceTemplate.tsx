import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Faq } from "@/components/ui/Faq";
import { RichText } from "@/components/ui/RichText";
import { SlideIn } from "@/components/ui/SlideIn";
import { Kube } from "@/components/kube/Kube";
import { ArrowRight, ArrowUpRight, Check } from "@/components/ui/icons";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { categoryOf, categoryEntry, childrenOf, servicePath, type ServiceEntry } from "@/content/services";
import { site } from "@/content/site";

export function ServiceTemplate({ s }: { s: ServiceEntry }) {
  const cat = categoryOf(s.category);
  const color = cat.color;
  const tint = (p: number) => `color-mix(in srgb, ${color} ${p}%, white)`;
  const kids = s.kind === "category" ? childrenOf(s.category) : [];
  const siblings = s.kind === "service" ? childrenOf(s.category).filter((x) => x.slug !== s.slug) : [];
  const parent = categoryEntry(s.category);

  const crumbs = [
    { label: "Vi leverer", href: "/vi-leverer" },
    ...(s.kind === "service" ? [{ label: cat.title, href: servicePath(parent) }] : []),
    { label: s.menuTitle, href: servicePath(s) },
  ];

  const faqLd =
    s.faq && s.faq.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "") } })),
        }
      : null;

  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <Breadcrumbs items={crumbs} />

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        {/* ── Hero ── */}
        <Cell tilt={false} as="section" className="relative flex flex-col p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:p-12" aria-label={s.title}>
          <div className="flex items-center gap-4">
            <Kube name={s.icon} color={color} size="xl" standalone />
            <SlideIn>
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.78rem] font-semibold tracking-[0.04em] text-ink uppercase" style={{ background: tint(16) }}>
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                {s.eyebrow}
              </span>
            </SlideIn>
          </div>
          <BlurHeading text={s.title} className="mt-8 max-w-[20ch] text-[2.3rem] leading-[1.04] sm:text-[3.1rem] lg:text-[3.6rem]" />
          <p className="mt-6 max-w-[58ch] text-[1.08rem] leading-relaxed text-ink-soft">{s.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={s.cta.href} size="lg">{s.cta.label}</Button>
            <Button href={site.phoneHref} variant="outline" size="lg" icon="phone">
              Ring {site.phone.replace("+47 ", "")}
            </Button>
          </div>
        </Cell>

        {/* ── Høydepunkter ── */}
        <Cell as="aside" className="flex flex-col p-7 md:col-span-6 lg:col-span-4" style={{ background: tint(13) }} aria-label="Høydepunkter">
          <p className="text-sm font-semibold text-ink/75">{s.kind === "category" ? "Dette dekker vi" : "Kort fortalt"}</p>
          <ul className="mt-5 grid gap-2.5">
            {s.highlights.map((h, i) => (
              <li key={h.label}>
                <SlideIn delay={0.25 + i * 0.06} className="w-full">
                  <span className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3">
                    {h.value ? (
                      <span className="font-display text-[1.7rem] leading-none font-semibold tabular-nums">{h.value}</span>
                    ) : (
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: tint(30) }}>
                        <Check size={14} />
                      </span>
                    )}
                    <span className="text-[0.95rem] font-medium leading-snug">{h.label}</span>
                  </span>
                </SlideIn>
              </li>
            ))}
          </ul>
          {s.kind === "service" && (
            <Link href={servicePath(parent)} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-ink/70 hover:text-ink">
              Alt innen {cat.title.toLowerCase()} <ArrowRight size={14} />
            </Link>
          )}
        </Cell>

        {/* ── Intro + sitat ── */}
        {s.intro && s.intro.length > 0 && (
          <Cell tilt={false} as="section" className={`p-7 sm:p-10 md:col-span-6 ${s.quote ? "lg:col-span-7" : "lg:col-span-12"}`} aria-label="Om tjenesten">
            <div className={`grid gap-5 text-[1.05rem] leading-relaxed text-ink-soft ${s.quote ? "" : "lg:grid-cols-2 lg:gap-10"}`}>
              {s.intro.map((p, i) => (
                <p key={i}><RichText text={p} /></p>
              ))}
            </div>
          </Cell>
        )}
        {s.quote && (
          <Cell href={s.quote.href} accent={color} className={`flex flex-col p-7 sm:p-9 md:col-span-6 ${s.intro?.length ? "lg:col-span-5" : "lg:col-span-12"}`} aria-label={`Sitat fra ${s.quote.org}`}>
            <span className="font-display text-6xl leading-none" style={{ color }} aria-hidden="true">“</span>
            <blockquote className="mt-2 max-w-[34ch] font-display text-[1.45rem] leading-[1.25] font-semibold">{s.quote.quote}</blockquote>
            <p className="mt-auto pt-6 text-[0.95rem]">
              <span className="font-semibold">{s.quote.name}</span>
              <span className="text-ink-mute"> · {s.quote.org}</span>
            </p>
          </Cell>
        )}

        {/* ── Undertjenester (kategori) ── */}
        {kids.length > 0 && (
          <>
            <SectionTitle className="md:col-span-6 lg:col-span-12" eyebrow={cat.title} title={`Tjenester innen ${cat.title.toLowerCase()}`} />
            {kids.map((k, i) => (
              <Cell key={k.slug} href={servicePath(k)} accent={color} className={`flex flex-col p-7 md:col-span-3 ${spanFor(kids.length, i)}`} aria-label={k.menuTitle}>
                <Kube name={k.icon} color={color} size="lg" />
                <h3 className="mt-6 text-[1.4rem] leading-tight">{k.menuTitle}</h3>
                <p className="mt-2 text-[0.96rem] text-ink-soft">{k.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold" style={{ color: "var(--color-ink)" }}>
                  Les mer <ArrowRight size={14} />
                </span>
              </Cell>
            ))}
          </>
        )}

        {/* ── Funksjoner ── */}
        {s.features && (
          <>
            <SectionTitle className="md:col-span-6 lg:col-span-12" eyebrow={s.menuTitle} title={s.features.heading} text={s.features.text} />
            {s.features.items.map((f, i) => (
              <Cell key={f.title} className={`flex flex-col p-7 md:col-span-3 ${featureSpan(s.features!.items.length, i)}`} style={i === 0 ? { background: tint(11) } : undefined}>
                <span className="font-display text-sm font-semibold tabular-nums" style={{ color: i === 0 ? "var(--color-ink)" : "var(--color-ink-mute)" }}>
                  <SlideIn delay={i * 0.05}>{String(i + 1).padStart(2, "0")}</SlideIn>
                </span>
                <h3 className={`mt-4 leading-tight ${i === 0 ? "text-[1.6rem]" : "text-[1.25rem]"}`}>{f.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft"><RichText text={f.text} /></p>
              </Cell>
            ))}
          </>
        )}

        {/* ── Steg ── */}
        {s.steps && (
          <>
            <SectionTitle className="md:col-span-6 lg:col-span-12" title={s.steps.heading} />
            {s.steps.items.map((st, i) => (
              <Cell key={st.title} className={`relative flex flex-col p-7 md:col-span-3 ${s.steps!.items.length === 4 ? "lg:col-span-3" : "lg:col-span-4"}`}>
                <span className="grid h-11 w-11 place-items-center rounded-full font-display text-lg font-semibold" style={{ background: tint(22) }}>
                  <SlideIn delay={i * 0.08}>{i + 1}</SlideIn>
                </span>
                <h3 className="mt-5 text-[1.2rem] leading-tight">{st.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{st.text}</p>
              </Cell>
            ))}
          </>
        )}

        {/* ── Priser / planer ── */}
        {s.plans && (
          <>
            <SectionTitle className="md:col-span-6 lg:col-span-12" title={s.plans.heading} text={s.plans.note} />
            {s.plans.items.map((pl, i) => (
              <Cell key={pl.name} className={`flex flex-col p-7 md:col-span-3 ${planSpan(s.plans!.items.length)}`} style={i === s.plans!.items.length - 1 && s.plans!.items.length > 2 ? { background: tint(11) } : undefined}>
                <h3 className="text-[1.2rem] leading-tight">{pl.name}</h3>
                {pl.price && (
                  <p className="mt-4 font-display text-[2rem] leading-none font-semibold">
                    <SlideIn delay={0.1 + i * 0.05}>{pl.price}</SlideIn>
                  </p>
                )}
                {pl.unit && <p className="mt-1.5 text-sm text-ink-mute">{pl.unit}</p>}
                {pl.note && <p className="mt-3 text-[0.92rem] text-ink-soft">{pl.note}</p>}
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {pl.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[0.93rem]">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: tint(26) }}>
                        <Check size={12} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </Cell>
            ))}
          </>
        )}

        {/* ── FAQ + relatert ── */}
        {s.faq && s.faq.length > 0 && (
          <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8" aria-label="Ofte stilte spørsmål">
            <h2 className="text-[1.8rem] leading-tight">Ofte stilte spørsmål</h2>
            <div className="mt-4">
              <Faq items={s.faq} />
            </div>
          </Cell>
        )}
        {s.related && s.related.length > 0 && (
          <Cell as="aside" className={`flex flex-col p-7 md:col-span-6 ${s.faq && s.faq.length ? "lg:col-span-4" : "lg:col-span-12"}`} aria-label="Les mer">
            <p className="text-sm font-semibold text-ink-mute">Les mer</p>
            <ul className={`mt-4 grid gap-2 ${s.faq && s.faq.length ? "" : "sm:grid-cols-3"}`}>
              {s.related.map((r) => {
                const ext = r.href.startsWith("http");
                const Comp = ext ? "a" : Link;
                return (
                  <li key={r.href}>
                    <Comp
                      href={r.href}
                      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group/rel flex items-center justify-between gap-3 rounded-2xl bg-canvas px-4 py-3.5 text-[0.95rem] font-medium transition-colors hover:bg-[color-mix(in_srgb,var(--color-brand)_12%,white)]"
                    >
                      {r.label}
                      <ArrowUpRight size={16} className="shrink-0 transition-transform duration-500 [transition-timing-function:var(--ease-spring)] group-hover/rel:rotate-45" />
                    </Comp>
                  </li>
                );
              })}
            </ul>
          </Cell>
        )}

        {/* ── CTA ── */}
        <Cell tilt={false} as="section" className="relative overflow-hidden p-8 text-white sm:p-12 md:col-span-6 lg:col-span-12" style={{ background: "#15171A" }} aria-label={s.cta.title}>
          <div className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full opacity-40 blur-3xl" style={{ background: color }} aria-hidden="true" />
          <div className="relative grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="max-w-[22ch] text-[2rem] leading-[1.08] text-white sm:text-[2.6rem]">{s.cta.title}</h2>
              <p className="mt-4 max-w-[56ch] text-[1.05rem] text-white/70">{s.cta.text}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Button href={s.cta.href} size="lg">{s.cta.label}</Button>
              <Button href={`mailto:${site.email}`} variant="light" size="lg" icon="up">
                {site.email}
              </Button>
            </div>
          </div>
        </Cell>

        {/* ── Søsken ── */}
        {siblings.length > 0 && (
          <>
            <SectionTitle className="md:col-span-6 lg:col-span-12" title={`Mer innen ${cat.title.toLowerCase()}`} />
            {siblings.map((k) => (
              <Cell key={k.slug} href={servicePath(k)} accent={color} className={`flex items-center gap-4 p-5 pr-16 md:col-span-3 ${siblings.length >= 4 ? "lg:col-span-3" : siblings.length === 3 ? "lg:col-span-4" : "lg:col-span-6"}`} aria-label={k.menuTitle}>
                <Kube name={k.icon} color={color} size="md" />
                <span>
                  <span className="block font-display text-[1.08rem] font-semibold">{k.menuTitle}</span>
                  <span className="block text-sm text-ink-mute">{k.summary}</span>
                </span>
              </Cell>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export function SectionTitle({ title, eyebrow, text, className = "" }: { title: string; eyebrow?: string; text?: string; className?: string }) {
  return (
    <div className={`px-2 pt-10 pb-1 ${className}`}>
      {eyebrow && <p className="text-sm font-semibold text-ink-mute">{eyebrow}</p>}
      <h2 className="mt-1 max-w-[26ch] text-[1.9rem] leading-tight sm:text-[2.3rem]">{title}</h2>
      {text && <p className="mt-2 max-w-[70ch] text-[0.98rem] text-ink-soft">{text}</p>}
    </div>
  );
}

function spanFor(n: number, i: number) {
  if (n === 1) return "lg:col-span-12";
  if (n === 2) return "lg:col-span-6";
  if (n === 3) return "lg:col-span-4";
  if (n === 4) return "lg:col-span-3";
  // 5: 2 store + 3 små
  return i < 2 ? "lg:col-span-6" : "lg:col-span-4";
}

function featureSpan(n: number, i: number) {
  if (n === 3) return "lg:col-span-4";
  if (n === 4) return i === 0 ? "lg:col-span-6" : i === 1 ? "lg:col-span-6" : "lg:col-span-6";
  if (n === 5) return i === 0 ? "lg:col-span-6 lg:row-span-2" : "lg:col-span-3";
  if (n === 6) return "lg:col-span-4";
  return "lg:col-span-4";
}

function planSpan(n: number) {
  if (n === 2) return "lg:col-span-6";
  if (n === 3) return "lg:col-span-4";
  return "lg:col-span-3";
}
