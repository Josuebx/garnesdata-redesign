import type { Metadata } from "next";
import Image from "next/image";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Counter, SlideIn } from "@/components/ui/SlideIn";
import { Marquee } from "@/components/ui/Marquee";
import { PlanComparator } from "@/components/fagstoff/PlanComparator";
import { Kube } from "@/components/kube/Kube";
import { clients, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Tjenesteavtaler – serviceavtaler for IT",
  description: "Sammenlign IT-tjenesteavtalene Grunnleggende, Fleksibel og Fastpriset. Finn serviceavtalen som passer virksomheten din – med en fast IT-konsulent.",
  alternates: { canonical: "/tjenesteavtaler" },
};

export default function Tjenesteavtaler() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <Breadcrumbs items={[{ label: "Tjenesteavtaler", href: "/tjenesteavtaler" }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:p-12" aria-label="IT-tjenesteavtaler">
          <Eyebrow>IT-tjenesteavtaler</Eyebrow>
          <BlurHeading text="Hvilken IT-tjenesteavtale passer deg?" className="mt-6 max-w-[16ch] text-[2.4rem] leading-[1.04] sm:text-[3.3rem] lg:text-[3.8rem]" />
          <p className="mt-6 max-w-[58ch] text-[1.08rem] leading-relaxed text-ink-soft">
            Det er en klar fordel å ha en dedikert IT-tekniker. Slik blir vi godt kjent med arbeidshverdagen deres og ser mulighetene til økt sikkerhet, automatiske arbeidsprosesser og en optimal IT-hverdag. Skal vi ta vare på hele eller deler av IT-infrastrukturen? Du velger selv.
          </p>
        </Cell>
        <Cell as="aside" className="flex flex-col p-7 md:col-span-6 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 14%, white)" }} aria-label="Timepris">
          <p className="text-sm font-semibold text-ink/75">Normal timepris</p>
          <p className="mt-3 font-display text-[3.2rem] leading-none font-semibold">
            <Counter value={1653} suffix=" kr" />
          </p>
          <p className="mt-2 text-sm text-ink-soft">eks. mva. Med en tjenesteavtale får du rabatt på timeprisen når du trenger support og rådgivning.</p>
          <ul className="mt-auto grid gap-2 pt-6 text-[0.95rem] font-medium">
            {["En fast IT-konsulent", "Ett fast nummer", "Én faktura"].map((t, i) => (
              <li key={t}>
                <SlideIn delay={0.2 + i * 0.07} className="w-full">
                  <span className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3">{t}</span>
                </SlideIn>
              </li>
            ))}
          </ul>
        </Cell>

        <section className="md:col-span-6 lg:col-span-12" aria-label="Sammenlign avtaler">
          <div className="pt-6">
            <PlanComparator />
          </div>
        </section>

        <Cell className="flex flex-col p-7 sm:p-9 md:col-span-3 lg:col-span-4">
          <Kube name="people" color="#7A5CFF" size="md" />
          <h2 className="mt-5 text-[1.45rem] leading-tight">Slik jobber vi med din IT</h2>
          <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft">
            Når du blir kunde hos oss, velger du én av de tre serviceavtalene. Uansett hva som skjer, har du da en fast IT-konsulent, et fast nummer, én faktura og trygghetsfølelsen du trenger i hverdagen.
          </p>
        </Cell>
        <Cell className="flex flex-col p-7 sm:p-9 md:col-span-3 lg:col-span-4">
          <Kube name="shield" color="#FF6B4A" size="md" />
          <h2 className="mt-5 text-[1.45rem] leading-tight">Hva er verdien for deg?</h2>
          <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft">
            Sluttresultatet vi leverer er noe alle virksomheter trenger – trygghet. Innholdet i avtalene tilpasses behovene og ønskene til deg og teamet ditt.
          </p>
        </Cell>
        <Cell className="flex flex-col p-7 sm:p-9 md:col-span-6 lg:col-span-4" style={{ background: "#15171A" }}>
          <p className="font-display text-[1.9rem] leading-[1.15] font-semibold text-white">Ingen kunder er for små – og definitivt ikke for oss.</p>
          <div className="mt-auto flex items-center gap-4 pt-8">
            <Image src="/team/kai-stensby.jpg" alt="Kai Stensby" width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
            <div>
              <p className="text-sm text-white/60">Snakk med Kai eller en av våre erfarne IT-konsulenter.</p>
              <a href={site.phoneHref} className="mt-1 inline-block font-semibold text-white underline decoration-brand decoration-2 underline-offset-4">{site.phone}</a>
            </div>
          </div>
        </Cell>

        <Cell as="section" tilt={false} aria-label="Kunder" className="py-8 md:col-span-6 lg:col-span-12">
          <p className="px-7 text-sm font-semibold text-ink-mute sm:px-9">Blant kundene våre</p>
          <Marquee duration={80} className="mt-5">
            {clients.map((c) => (
              <span key={c.name} className="mx-2 inline-flex h-12 items-center rounded-full bg-canvas px-5 font-display text-[1.05rem] font-semibold whitespace-nowrap text-ink/80">{c.name}</span>
            ))}
          </Marquee>
        </Cell>

        <Cell tilt={false} as="section" className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10 md:col-span-6 lg:col-span-12" aria-label="Kom i gang">
          <div>
            <h2 className="text-[1.9rem] leading-tight">Har du flere spørsmål om IT?</h2>
            <p className="mt-2 max-w-[60ch] text-ink-soft">God oversikt og orden rundt IT-løsningen er den viktigste langsiktige investeringen du kan gjøre for virksomheten din.</p>
          </div>
          <Button href="/kontakt-oss" size="lg">Kom i gang</Button>
        </Cell>
      </div>
    </div>
  );
}
