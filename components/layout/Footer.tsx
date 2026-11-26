import Link from "next/link";
import { site, fagstoff } from "@/content/site";
import { getMenu } from "@/content/menu";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

const shortcuts = [
  { label: "FAQ – ofte stilte spørsmål", href: "/faq-ofte-stilte-sporsmal" },
  { label: "Våre partnere", href: "/partnere" },
  { label: "Kundereferanser", href: "/kundereferanser" },
  { label: "Personvernerklæring", href: "/personvernerklring" },
  { label: "Salgsbetingelser", href: "/salgsbetingelser" },
  { label: "GDPR", href: "/gdpr" },
  { label: "Code of conduct", href: "/code-of-conduct" },
  { label: "Supplier code of conduct", href: "/supplier-code-of-conduct" },
  { label: "Åpenhetsloven", href: "/apenhetsloven-garnes-data" },
];

export function Footer() {
  const menu = getMenu();
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[36px] bg-ink text-white">
        <div className="grid gap-10 px-6 py-12 sm:px-10 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/g-mark.svg" alt="" width={40} height={40} className="h-10 w-10" />
            <p className="mt-6 max-w-sm font-display text-[1.7rem] leading-tight font-semibold">Din proaktive IT-partner – eid av de ansatte.</p>
            <div className="mt-8 max-w-md">
              <p className="text-sm font-semibold text-white/70">Nyhetsbrev</p>
              <p className="mt-1 text-sm text-white/70">Nyheter om IT, KI og datasikkerhet. Meld deg av når du vil.</p>
              <NewsletterForm tone="dark" className="mt-4" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-white/65">Vi leverer</p>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                {menu.map((c) => (
                  <li key={c.key}>
                    <Link href={c.href} className="text-white/85 hover:text-white">
                      {c.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/tjenesteavtaler" className="text-white/85 hover:text-white">
                    Tjenesteavtaler
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white/65">Fagstoff</p>
              <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                {fagstoff.map((f) => (
                  <li key={f.href}>
                    <Link href={f.href} className="text-white/85 hover:text-white">
                      {f.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-sm font-semibold text-white/65">Kontakt</p>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] text-white/85">
                <li>{site.hours}</li>
                <li>
                  <a href={site.phoneHref} className="hover:text-white">{site.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
                </li>
                {site.offices.slice(0, 2).map((o) => (
                  <li key={o.city} className="text-white/60">{o.address}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-semibold text-white/65">Kundeportal</p>
              <ul className="mt-3 space-y-2 text-[0.95rem]">
                <li><a href={site.links.m365} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white">Logg inn i Microsoft 365</a></li>
                <li><a href={site.links.remote} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white">Fjernhjelp</a></li>
                <li><a href={site.links.webshop} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white">Webshop</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-8 sm:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-white/65">Snarveier</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {shortcuts.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="text-white/70 hover:text-white">{s.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-white/65">Søsterselskaper i Garnes Gruppen</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {site.sisterCompanies.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 text-sm text-white/65 sm:flex-row">
            <p>© {new Date().getFullYear()} Garnes Data AS · Medarbeidereid · Oslo · Trondheim · Island</p>
            <ul className="flex gap-5">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a>
                </li>
              ))}
              <li><Link href="/english" lang="en" className="hover:text-white">English</Link></li>
              <li><a href={site.links.icelandic} lang="is" className="hover:text-white">Íslenska</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
