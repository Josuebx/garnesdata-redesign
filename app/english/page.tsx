import type { Metadata } from "next";
import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Counter } from "@/components/ui/SlideIn";
import { Kube } from "@/components/kube/Kube";
import { categories, categoryEntry, servicePath, type CategoryKey } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Garnes Data – your proactive IT partner",
  description: "Garnes Data is a 100% employee-owned IT company in Oslo, Trondheim and Iceland, providing IT services and IT security for small and medium-sized businesses.",
  alternates: { canonical: "/english", languages: { en: "/english", "nb-NO": "/" } },
  openGraph: { locale: "en_GB" },
};

const en: Record<CategoryKey, { title: string; text: string }> = {
  "it-tjenester": { title: "IT services", text: "Operations, support and security from one provider." },
  "it-radgivning": { title: "IT consulting", text: "Strategy, budget and the right choices – incl. IT for architects." },
  skytjenester: { title: "Cloud services", text: "Microsoft 365, Google Workspace, LucidLink, Adobe and Dropbox." },
  "it-sikkerhet": { title: "IT security", text: "Backup, password manager, EDR, email and identity security." },
  "kunstig-intelligens": { title: "Artificial intelligence", text: "Microsoft 365 Copilot – securely configured from day one." },
  "andre-tjenester": { title: "Other services", text: "Apple for business, business telephony and networking." },
};

const delivery = [
  { icon: "drift", title: "IT infrastructure", text: "We specialise in optimising IT infrastructure and cloud computing for every business – from servers to network, user access and applications, and how they communicate internally and externally.", color: "#1FAE7A" },
  { icon: "compass", title: "Consulting services", text: "Garnes Data consists of experienced and skilled IT consultants, with long experience from diverse assignments for customers like Deloitte, NSM and the Norwegian Cyber Defence Force.", color: "#7A5CFF" },
  { icon: "checklist", title: "Service level agreements", text: "You get a service agreement developed for your business. If your needs change, so does your contract. Our focus is safety and predictability, at a low cost and high flexibility.", color: "#F68520" },
] as const;

const customers = [
  { name: "Snøhetta", text: "World-leading architecture and design firm. Global IT and a complete range of services." },
  { name: "Matspecialen", text: "Leading catering company in Oslo. A complete range of services." },
  { name: "Sisters in Business", text: "Sustainable clothing production by women from an immigrant background." },
  { name: "Norwegian Film Institute", text: "Consulting, cloud services, licenses and operations/monitoring." },
];

export default function English() {
  return (
    <div lang="en" className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:p-12" aria-label="About Garnes Data">
          <Eyebrow>English</Eyebrow>
          <BlurHeading text="Making IT simple – your proactive IT partner." className="mt-6 max-w-[15ch] text-[2.5rem] leading-[1.03] sm:text-[3.5rem] lg:text-[4rem]" />
          <p className="mt-6 max-w-[60ch] text-[1.08rem] leading-relaxed text-ink-soft">
            Garnes Data is a 100% employee-owned IT company based in Oslo. We provide a full menu of IT services and IT security, especially for small and medium-sized businesses. Our vision is to give our customers a secure and the best possible IT solution at a reasonable and predictable cost.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`mailto:${site.email}`} size="lg" icon="mail">Contact us</Button>
            <Button href={site.phoneHref} variant="outline" size="lg" icon="phone">{site.phone}</Button>
          </div>
        </Cell>
        <Cell className="flex flex-col p-7 md:col-span-6 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 15%, white)" }}>
          <p className="text-sm font-semibold text-ink/75">Employee-owned</p>
          <p className="mt-3 font-display text-[4.4rem] leading-none font-semibold"><Counter value={100} suffix=" %" /></p>
          <p className="mt-3 text-ink-soft">The people who help you own the company.</p>
          <p className="mt-auto pt-6 text-sm text-ink-soft">One of several technology companies in the Garnes Group, with teams in Oslo, Trondheim and Iceland.</p>
        </Cell>

        {delivery.map((d) => (
          <Cell key={d.title} className="flex flex-col p-7 md:col-span-2 lg:col-span-4">
            <Kube name={d.icon} color={d.color} size="md" />
            <h2 className="mt-5 text-[1.35rem] leading-tight">{d.title}</h2>
            <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft">{d.text}</p>
          </Cell>
        ))}

        <div className="px-2 pt-10 pb-1 md:col-span-6 lg:col-span-12">
          <h2 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">What we deliver</h2>
          <p className="mt-1 text-ink-soft">Service pages are in Norwegian – we’re happy to walk you through them in English.</p>
        </div>
        {categories.map((c) => (
          <Cell key={c.key} href={servicePath(categoryEntry(c.key))} accent={c.color} className="flex items-start gap-4 p-6 pr-16 md:col-span-3 lg:col-span-4" aria-label={en[c.key].title}>
            <Kube name={c.icon} color={c.color} size="md" />
            <span>
              <span lang="en" className="block font-display text-[1.15rem] font-semibold">{en[c.key].title}</span>
              <span className="block text-[0.92rem] text-ink-soft">{en[c.key].text}</span>
            </span>
          </Cell>
        ))}

        <Cell className="flex flex-col p-7 sm:p-9 md:col-span-6 lg:col-span-7">
          <h2 className="text-[1.6rem] leading-tight">Some of our customers</h2>
          <p className="mt-1 text-[0.96rem] text-ink-soft">Many are in the creative industries and the cultural sector, but we have all kinds of customers.</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {customers.map((c) => (
              <li key={c.name} className="rounded-2xl bg-canvas p-4">
                <p className="font-semibold">{c.name}</p>
                <p className="text-[0.9rem] text-ink-soft">{c.text}</p>
              </li>
            ))}
          </ul>
          <blockquote className="mt-5 rounded-2xl p-5 font-display text-[1.2rem] font-semibold" style={{ background: "color-mix(in srgb, var(--color-cat-adv) 9%, white)" }}>
            “Fantastic service, quick and efficient.” <span className="font-sans text-sm font-normal text-ink-mute">— Farzaneh, Sisters in Business</span>
          </blockquote>
        </Cell>

        <Cell className="flex flex-col p-7 sm:p-9 md:col-span-6 lg:col-span-5" style={{ background: "#15171A" }}>
          <h2 className="text-[1.6rem] leading-tight text-white">Contact</h2>
          <ul className="mt-4 grid gap-3 text-[0.95rem] text-white/75">
            {site.offices.map((o) => (
              <li key={o.city}>
                <span className="font-semibold text-white">{o.city}</span> · {o.address} · {o.phone}
              </li>
            ))}
            <li>Opening hours: Monday–Friday, 08:00–16:00</li>
          </ul>
          <div className="mt-auto pt-8">
            <p className="text-sm font-semibold text-white/60">Newsletter (in Norwegian)</p>
            <NewsletterForm tone="dark" lang="en" className="mt-3" />
          </div>
        </Cell>
        <p className="px-2 text-sm text-ink-mute md:col-span-6 lg:col-span-12">
          Read our <Link href="/code-of-conduct" className="underline">code of conduct</Link> · <Link href="/" lang="nb" className="underline">Norsk</Link>
        </p>
      </div>
    </div>
  );
}
