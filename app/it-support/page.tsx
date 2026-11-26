import type { Metadata } from "next";
import Image from "next/image";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Faq } from "@/components/ui/Faq";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { SlideIn } from "@/components/ui/SlideIn";
import { Kube } from "@/components/kube/Kube";
import { people, site } from "@/content/site";

export const metadata: Metadata = {
  title: "IT-support og helpdesk – fjernhjelp",
  description: "Rask og trygg IT-support fra Garnes Data. Få hjelp via helpdesk, telefon og fjernhjelp, mandag–fredag kl. 08–16.",
  alternates: { canonical: "/it-support" },
};

const actions = [
  { icon: "ticket", title: "Kontakt helpdesk", text: "Send inn en sak – vi svarer på telefon, chat og e-post.", href: site.links.helpdesk, color: "#F68520" },
  { icon: "remote", title: "Start fjernhjelp", text: "Vi kobler oss sikkert til maskinen din og løser problemet direkte.", href: site.links.remote, color: "#4C8DFF" },
  { icon: "m365", title: "Logg inn i Microsoft 365", text: "Administrer og kom raskt i gang med den skybaserte arbeidsflaten.", href: site.links.m365, color: "#7A5CFF" },
  { icon: "cart", title: "Besøk webshop", text: "Bestill PC-er, nettverk, backupløsninger og mer.", href: site.links.webshop, color: "#1FAE7A" },
] as const;

const faq = [
  { q: "Hvordan kontakter jeg support?", a: "Send e-post til [hjelp@garnesdata.no](mailto:hjelp@garnesdata.no) eller ring [+47 21 42 10 10](tel:+4721421010)." },
  { q: "Er hjelp tilgjengelig utenfor kontortid?", a: "Support er tilgjengelig mandag–fredag 08.00–16.00. Forespørsler i helger og på kveldstid besvares så raskt vi kan i ordinær åpningstid." },
  { q: "Hva gjør jeg hvis PC-en min er treg?", a: "Årsaken er ofte programvareoppdateringer som ikke er utført. Gå til Innstillinger → Windows Update → Se etter oppdateringer, og utfør eventuelle oppdateringer. Om det ikke ligger noen oppdateringer der, kan det hjelpe å skru maskinen helt av og på. Er det fremdeles tregt, kontakt oss." },
  { q: "Hva koster det å få hjelp?", a: "Support via serviceavtaler gir bedre priser og prioritet. Normal timepris er 1 653 kr eks. mva. [Se tjenesteavtalene våre](/tjenesteavtaler)." },
];

export default function Support() {
  const frontline = people.filter((p) => ["trygve-langballe", "henrik-garnes", "william-madsen"].includes(p.slug));
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <Breadcrumbs items={[{ label: "Support", href: "/it-support" }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="flex flex-col p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:p-12" aria-label="IT-support">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>IT-support</Eyebrow>
            <OpenStatus className="!bg-canvas" />
          </div>
          <BlurHeading text="Rask og smilende hjelp når du trenger det." className="mt-6 max-w-[16ch] text-[2.5rem] leading-[1.03] sm:text-[3.4rem] lg:text-[4rem]" />
          <p className="mt-6 max-w-[58ch] text-[1.08rem] leading-relaxed text-ink-soft">
            Vi er din eksterne IT-avdeling. Enten det gjelder e-post, Microsoft-programmer, internett, Teams eller IT-sikkerhet på tvers av enheter – vi hjelper deg med det du står fast på.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.phoneHref} size="lg" icon="phone">Ring {site.phone}</Button>
            <Button href={`mailto:${site.email}`} variant="outline" size="lg" icon="mail">{site.email}</Button>
          </div>
        </Cell>

        <Cell className="flex flex-col p-7 md:col-span-6 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 15%, white)" }}>
          <Kube name="clock" color="#F68520" size="md" />
          <p className="mt-5 text-sm font-semibold text-ink/75">Åpnings- og telefontider</p>
          <p className="mt-1 font-display text-[2rem] leading-tight font-semibold">Mandag–fredag<br />kl. 08–16</p>
          <p className="mt-3 text-[0.95rem] text-ink-soft">Vi har ikke vaktordning i helgene, men send oss gjerne en e-post – vi svarer så snart vi kan i åpningstiden.</p>
        </Cell>

        {actions.map((a) => (
          <Cell key={a.title} href={a.href} accent={a.color} className="flex flex-col p-7 md:col-span-3 lg:col-span-3" aria-label={a.title}>
            <Kube name={a.icon} color={a.color} size="lg" />
            <h2 className="mt-6 text-[1.3rem] leading-tight">{a.title}</h2>
            <p className="mt-2 text-[0.94rem] text-ink-soft">{a.text}</p>
          </Cell>
        ))}

        <Cell as="section" className="p-7 sm:p-9 md:col-span-6 lg:col-span-7" aria-label="Slik fungerer fjernhjelp">
          <h2 className="text-[1.7rem] leading-tight">Slik fungerer fjernhjelp</h2>
          <ol className="mt-6 grid gap-3">
            {[
              ["Ta kontakt", `Ring ${site.phone} eller send en sak til helpdesk, så får du en tekniker.`],
              ["Start fjernhjelp", "Klikk «Start fjernhjelp» og kjør programmet som lastes ned."],
              ["Vi løser det sammen", "Teknikeren kobler seg sikkert til maskinen din og løser problemet direkte – du ser alt som skjer."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl bg-canvas p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white font-display text-lg font-semibold">
                  <SlideIn delay={i * 0.08}>{i + 1}</SlideIn>
                </span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="block text-[0.95rem] text-ink-soft">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-6"><Button href={site.links.remote} variant="dark">Start fjernhjelp</Button></div>
        </Cell>

        <Cell className="flex flex-col p-7 sm:p-9 md:col-span-6 lg:col-span-5">
          <h2 className="text-[1.5rem] leading-tight">Når du ringer, møter du som oftest …</h2>
          <ul className="mt-6 grid grid-cols-3 gap-3">
            {frontline.map((p, i) => (
              <li key={p.slug}>
                <SlideIn delay={i * 0.07} className="w-full">
                  <span className="block w-full">
                    <span className="relative block aspect-square overflow-hidden rounded-[18px] bg-canvas">
                      <Image src={`/team/${p.slug}.jpg`} alt={p.name} fill sizes="160px" className="object-cover" />
                    </span>
                    <span className="mt-2 block text-[0.95rem] font-semibold">{p.name.split(" ")[0]}</span>
                  </span>
                </SlideIn>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-6 text-[0.95rem] text-ink-soft">Bak dem står teamleder Kai og våre senior IT-konsulenter.</p>
        </Cell>

        <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8" aria-label="Ofte stilte spørsmål">
          <h2 className="text-[1.8rem] leading-tight">Ofte stilte spørsmål om IT-support</h2>
          <div className="mt-4"><Faq items={faq} /></div>
        </Cell>
        <Cell href="/faq-ofte-stilte-sporsmal" accent="#F68520" className="flex flex-col p-7 md:col-span-6 lg:col-span-4" aria-label="Alle ofte stilte spørsmål">
          <Kube name="ticket" color="#F68520" size="md" />
          <h2 className="mt-5 text-[1.4rem] leading-tight">Flere spørsmål?</h2>
          <p className="mt-2 text-ink-soft">Se alle ofte stilte spørsmål om praktisk informasjon, priser og IT-sikkerhet.</p>
        </Cell>
      </div>
    </div>
  );
}
