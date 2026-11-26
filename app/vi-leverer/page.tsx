import type { Metadata } from "next";
import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SlideIn } from "@/components/ui/SlideIn";
import { Kube } from "@/components/kube/Kube";
import { ArrowRight } from "@/components/ui/icons";
import { categories, categoryEntry, childrenOf, servicePath } from "@/content/services";

export const metadata: Metadata = {
  title: "Vi leverer – IT-tjenester for SMB",
  description: "Alt Garnes Data leverer: IT-tjenester, IT-rådgivning, skytjenester, IT-sikkerhet, kunstig intelligens, Apple, bedriftstelefoni og nettverk.",
  alternates: { canonical: "/vi-leverer" },
};

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

export default function ViLeverer() {
  const order = ["it-sikkerhet", "skytjenester", "it-tjenester", "it-radgivning", "kunstig-intelligens", "andre-tjenester"] as const;
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <Breadcrumbs items={[{ label: "Vi leverer", href: "/vi-leverer" }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:p-12" aria-label="Vi leverer">
          <Eyebrow>Vi leverer</Eyebrow>
          <BlurHeading text="Alt innen IT – ett team og én partner å forholde seg til." className="mt-6 max-w-[18ch] text-[2.4rem] leading-[1.04] sm:text-[3.3rem] lg:text-[3.8rem]" />
          <p className="mt-6 max-w-[58ch] text-[1.08rem] leading-relaxed text-ink-soft">
            Vi dekker alt fra daglig drift og brukerstøtte til Microsoft 365, skysikkerhet, Copilot-implementering og rådgivning om forretningsløsninger og lisenser.
          </p>
        </Cell>
        <Cell as="aside" className="flex flex-col p-7 md:col-span-6 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 14%, white)" }} aria-label="Tjenesteavtaler">
          <p className="text-sm font-semibold text-ink/75">Usikker på hvor du skal starte?</p>
          <p className="mt-3 font-display text-[1.6rem] leading-tight font-semibold">Med en tjenesteavtale får du en fast IT-konsulent, ett fast nummer og én faktura.</p>
          <div className="mt-auto pt-6">
            <Button href="/tjenesteavtaler">Sammenlign avtalene</Button>
          </div>
        </Cell>

        {order.map((k, i) => {
          const c = categories.find((x) => x.key === k)!;
          const e = categoryEntry(k);
          const kids = childrenOf(k);
          return (
            <Cell key={k} as="section" className={`flex flex-col p-7 sm:p-8 md:col-span-6 ${spans[i]}`} aria-label={c.title}>
              <Link href={servicePath(e)} className="group/cat flex items-start gap-4">
                <Kube name={c.icon} color={c.color} size="lg" />
                <span>
                  <span className="flex items-center gap-2 font-display text-[1.6rem] leading-tight font-semibold">
                    {c.title}
                    <ArrowRight size={18} className="transition-transform duration-500 [transition-timing-function:var(--ease-spring)] group-hover/cat:translate-x-1" />
                  </span>
                  <span className="mt-1 block max-w-[46ch] text-[0.98rem] text-ink-soft">{e.summary}</span>
                </span>
              </Link>
              {kids.length > 0 ? (
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {kids.map((s, j) => (
                    <li key={s.slug}>
                      <SlideIn delay={j * 0.05} className="w-full">
                        <Link href={servicePath(s)} className="group/kube flex w-full items-center gap-3 rounded-2xl p-2 pr-4 transition-colors hover:bg-canvas" style={{ background: `color-mix(in srgb, ${c.color} 7%, white)` }}>
                          <Kube name={s.icon} color={c.color} size="sm" />
                          <span className="min-w-0">
                            <span className="block text-[0.95rem] font-semibold">{s.menuTitle}</span>
                            <span className="block truncate text-[0.82rem] text-ink-mute">{s.summary}</span>
                          </span>
                        </Link>
                      </SlideIn>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 rounded-2xl p-4 text-[0.95rem] text-ink-soft" style={{ background: `color-mix(in srgb, ${c.color} 8%, white)` }}>
                  {e.highlights.map((h) => h.label).join(" · ")}
                </p>
              )}
            </Cell>
          );
        })}
      </div>
    </div>
  );
}
