import type { Metadata } from "next";
import { Suspense } from "react";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Cell } from "@/components/ui/Cell";
import { ContactForm } from "@/components/ui/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { Kube } from "@/components/kube/Kube";
import { ArrowUpRight, Mail, Phone } from "@/components/ui/icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Kontakt oss",
  description: "Løs IT-utfordringene med en proaktiv IT-partner. Kontakt Garnes Data i Oslo, Trondheim eller Reykjavík på e-post, telefon eller kontaktskjema.",
  alternates: { canonical: "/kontakt-oss" },
};

export default function Kontakt() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <Breadcrumbs items={[{ label: "Kontakt", href: "/kontakt-oss" }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-7 lg:p-12" aria-label="Kontaktskjema">
          <Eyebrow>Kontakt oss</Eyebrow>
          <BlurHeading text="Vi ser frem til å snakke med deg." className="mt-6 max-w-[14ch] text-[2.4rem] leading-[1.04] sm:text-[3.2rem]" />
          <p className="mt-4 max-w-[52ch] text-[1.05rem] text-ink-soft">Har du IT-utfordringer eller vil oppdage mulighetene for virksomheten din? Send oss en e-post, ring, eller fyll ut skjemaet.</p>
          <div className="mt-8">
            <Suspense fallback={<div className="h-96" />}>
              <ContactForm />
            </Suspense>
          </div>
        </Cell>
        <div className="grid content-start gap-4 md:col-span-6 lg:col-span-5">
          <Cell className="p-7" style={{ background: "color-mix(in srgb, var(--color-brand) 15%, white)" }}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-[1.4rem] font-semibold">Ring eller skriv</p>
              <OpenStatus />
            </div>
            <div className="mt-5 grid gap-2">
              <a href={site.phoneHref} className="flex h-14 items-center gap-3 rounded-2xl bg-white px-4 text-[1.05rem] font-semibold"><Phone size={18} /> {site.phone}</a>
              <a href={`mailto:${site.email}`} className="flex h-14 items-center gap-3 rounded-2xl bg-white px-4 text-[1.05rem] font-semibold"><Mail size={18} /> {site.email}</a>
            </div>
            <p className="mt-4 text-sm text-ink-soft">{site.hours}</p>
          </Cell>
          {site.offices.map((o, i) => (
            <Cell key={o.city} href={o.map} accent={["#F68520", "#4C8DFF", "#1FAE7A"][i]} className="flex items-start gap-4 p-6 pr-16" aria-label={`Veibeskrivelse til ${o.city}`}>
              <Kube name="pin" color={["#F68520", "#4C8DFF", "#1FAE7A"][i]} size="md" />
              <div>
                <p className="text-xs font-semibold tracking-wide text-ink-mute uppercase">{o.label}</p>
                <p className="mt-1 font-display text-[1.25rem] font-semibold">{o.city}</p>
                <p className="text-[0.95rem] text-ink-soft">{o.address}</p>
                <p className="text-[0.95rem] text-ink-soft">{o.phone} · {o.email}</p>
              </div>
            </Cell>
          ))}
          <p className="flex items-center gap-1.5 px-2 text-sm text-ink-mute">
            Garnes Data er en del av Garnes Gruppen – en internasjonal teknologigruppe.
            <a href="https://garnesgruppen.no" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-ink"><ArrowUpRight size={14} /></a>
          </p>
        </div>
      </div>
    </div>
  );
}
