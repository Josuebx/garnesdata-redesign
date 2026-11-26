import type { Metadata } from "next";
import Image from "next/image";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Counter, SlideIn } from "@/components/ui/SlideIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kube } from "@/components/kube/Kube";
import { clients, people, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Om oss – medarbeidereid IT-partner",
  description: "Bli kjent med menneskene i Garnes Data – et 100 % medarbeidereid IT-selskap i Oslo, Trondheim og på Island, og en del av Garnes Gruppen.",
  alternates: { canonical: "/om-oss" },
};

export default function OmOss() {
  const leaders = people.filter((p) => p.leader);
  const team = people.filter((p) => !p.leader);
  const kunder = clients.filter((c) => c.note);
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <Breadcrumbs items={[{ label: "Om oss", href: "/om-oss" }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:p-12" aria-label="Vi er Garnes Data">
          <Eyebrow>Om oss</Eyebrow>
          <BlurHeading text="Vi er Garnes Data. Ett skritt foran." className="mt-6 max-w-[14ch] text-[2.5rem] leading-[1.02] sm:text-[3.6rem] lg:text-[4.2rem]" />
          <div className="mt-6 grid max-w-[70ch] gap-4 text-[1.05rem] leading-relaxed text-ink-soft">
            <p>Med oss får du en proaktiv IT-konsulent. Det betyr at vi ser mulighetene og løsningene du har i et teknologisamfunn som utvikler seg raskt.</p>
            <p>Vi er de små og mellomstore virksomhetenes IT-partner, og lever for å hjelpe deg å forenkle og sikre arbeidshverdagen til en fornuftig og forutsigbar pris. Vi er uavhengige av produsentene og leverer eller anbefaler det vi i hvert tilfelle mener er den beste løsningen for kunden.</p>
          </div>
        </Cell>
        <Cell className="flex flex-col p-7 md:col-span-3 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 15%, white)" }}>
          <p className="text-sm font-semibold text-ink/75">Eid av de ansatte</p>
          <p className="mt-3 font-display text-[4.6rem] leading-none font-semibold"><Counter value={100} suffix=" %" /></p>
          <p className="mt-3 text-ink-soft">Garnes Data er et 100 % medarbeidereid IT-selskap. De som hjelper deg, eier selskapet.</p>
          <p className="mt-auto pt-6 text-sm text-ink-soft">En del av <a href="https://garnesgruppen.no" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-2">Garnes Gruppen</a> – i spissen på teknologi.</p>
        </Cell>

        <Cell className="relative min-h-[320px] overflow-hidden md:col-span-3 lg:col-span-5 lg:row-span-2" tilt={false}>
          <Image src="/img/group.jpg" alt="Ansatte i Garnes Data" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
        </Cell>
        {site.offices.slice(0, 2).map((o, i) => (
          <Cell key={o.city} className="flex flex-col p-7 sm:p-9 md:col-span-3 lg:col-span-7">
            <div className="flex items-center gap-3">
              <Kube name="pin" color={i === 0 ? "#F68520" : "#4C8DFF"} size="md" />
              <p className="text-xs font-semibold tracking-wide text-ink-mute uppercase">{o.label} · {o.area}</p>
            </div>
            <p className="mt-5 font-display text-[1.7rem] leading-tight font-semibold">IT-support og rådgivning i {o.city}</p>
            <p className="mt-1 text-[0.98rem] text-ink-soft">{o.address} · {o.phone}</p>
            <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex pt-6 text-sm font-medium underline decoration-brand decoration-2 underline-offset-4">Finn veien</a>
          </Cell>
        ))}

        <div className="px-2 pt-10 pb-1 md:col-span-6 lg:col-span-12">
          <h2 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">Møt ledelsen</h2>
        </div>
        {leaders.map((p, i) => (
          <Cell key={p.slug} as="article" className="flex flex-col overflow-hidden md:col-span-3 lg:col-span-4">
            <div className="relative aspect-[3/2] bg-canvas">
              <Image src={`/team/${p.slug}.jpg`} alt={p.name} fill sizes="(min-width:1024px) 420px, 50vw" className="object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-[1.25rem]">{p.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-ink-mute"><SlideIn delay={i * 0.04}>{p.role}</SlideIn></p>
              {p.bio && <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">{p.bio}</p>}
            </div>
          </Cell>
        ))}

        <div className="px-2 pt-10 pb-1 md:col-span-6 lg:col-span-12">
          <h2 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">Folkene som fikser IT-hverdagen din</h2>
          <p className="mt-2 max-w-[62ch] text-ink-soft">Når du ringer, møter du ekte spesialister som kjenner IT-miljøet ditt – klare til å løse både daglige utfordringer og de strategiske valgene.</p>
        </div>
        <Cell tilt={false} className="p-4 md:col-span-6 lg:col-span-12">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {team.map((p) => (
              <li key={p.slug} className="rounded-[20px] bg-canvas p-3">
                <div className="relative aspect-square overflow-hidden rounded-[16px]">
                  <Image src={`/team/${p.slug}.jpg`} alt={p.name} fill sizes="(min-width:1024px) 240px, 45vw" className="object-cover" />
                </div>
                <p className="mt-3 px-1 font-semibold leading-tight">{p.name}</p>
                {p.role && <p className="px-1 pb-1 text-[0.82rem] leading-snug text-ink-mute">{p.role}</p>}
              </li>
            ))}
          </ul>
        </Cell>

        <div className="px-2 pt-10 pb-1 md:col-span-6 lg:col-span-12">
          <h2 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">Noen av kundene våre</h2>
        </div>
        {kunder.slice(0, 12).map((c) => (
          <Cell key={c.name} className="p-6 md:col-span-3 lg:col-span-3">
            <p className="font-display text-[1.15rem] font-semibold">{c.name}</p>
            <p className="mt-1 text-[0.9rem] text-ink-soft">{c.note}</p>
          </Cell>
        ))}

        <Cell tilt={false} className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center md:col-span-6 lg:col-span-12" style={{ background: "#15171A" }}>
          <div>
            <p className="font-display text-[1.7rem] leading-tight font-semibold text-white">Åpenhet og ansvar</p>
            <p className="mt-1 text-white/60">Slik jobber vi med åpenhetsloven og underleverandører.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href="/apenhetsloven-garnes-data" variant="light">Åpenhetsloven</Button>
            <Button href="/supplier-code-of-conduct" variant="brand">Supplier code of conduct</Button>
          </div>
        </Cell>
      </div>
    </div>
  );
}
