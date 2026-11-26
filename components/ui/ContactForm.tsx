"use client";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "./Button";
import { Check } from "./icons";
import { site } from "@/content/site";

const topics = ["IT-support", "Tjenesteavtale", "IT-sikkerhet", "Skytjenester", "Microsoft 365 / Copilot", "IT for arkitekter", "Annet"];
const agreement: Record<string, string> = { grunnleggende: "Grunnleggende", fleksibel: "Fleksibel", fastpriset: "Fastpriset" };

/** Kontaktskjema. Åpner e-postprogrammet med ferdig utfylt henvendelse til hjelp@garnesdata.no. */
export function ContactForm() {
  const params = useSearchParams();
  const avtale = agreement[params.get("avtale") ?? ""];
  const [topic, setTopic] = useState(avtale ? "Tjenesteavtale" : "IT-support");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Navn: ${f.get("navn")}`,
      `Bedrift: ${f.get("bedrift") || "-"}`,
      `Telefon: ${f.get("telefon") || "-"}`,
      `E-post: ${f.get("epost")}`,
      "",
      String(f.get("melding") || ""),
    ].join("\n");
    const subject = `[Kontaktskjema] ${topic}${avtale && topic === "Tjenesteavtale" ? ` – ${avtale}` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "h-12 w-full rounded-2xl bg-canvas px-4 text-[0.97rem] outline-none transition-shadow focus:ring-2 focus:ring-brand";
  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <m.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-start gap-4 py-6" role="status">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-cat-drift text-white"><Check size={26} /></span>
          <p className="font-display text-[1.6rem] font-semibold">Takk! E-postprogrammet ditt åpnes nå.</p>
          <p className="text-ink-soft">Åpnet det seg ikke? Send oss en e-post direkte på <a className="font-semibold underline decoration-brand decoration-2 underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a> eller ring {site.phone}.</p>
          <button type="button" onClick={() => setSent(false)} className="text-sm font-medium text-ink-soft underline underline-offset-2">Send en ny henvendelse</button>
        </m.div>
      ) : (
        <m.form key="form" exit={{ opacity: 0, y: -8 }} onSubmit={submit} className="grid gap-4">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-ink-mute">Hva gjelder det?</legend>
            <div className="flex flex-wrap gap-1.5">
              {topics.map((t) => (
                <button key={t} type="button" onClick={() => setTopic(t)} aria-pressed={topic === t} className="relative h-9 rounded-full px-3.5 text-sm font-medium">
                  {topic === t ? <m.span layoutId="topic-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 32 }} /> : <span className="absolute inset-0 rounded-full bg-canvas" />}
                  <span className={`relative ${topic === t ? "text-white" : "text-ink-soft"}`}>{t}</span>
                </button>
              ))}
            </div>
            {avtale && topic === "Tjenesteavtale" && <p className="mt-3 text-sm text-ink-soft">Valgt avtale: <strong className="text-ink">{avtale}</strong></p>}
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">Navn<input name="navn" required autoComplete="name" className={field} /></label>
            <label className="grid gap-1.5 text-sm font-medium">Bedrift<input name="bedrift" autoComplete="organization" className={field} /></label>
            <label className="grid gap-1.5 text-sm font-medium">E-post<input name="epost" type="email" required autoComplete="email" className={field} /></label>
            <label className="grid gap-1.5 text-sm font-medium">Telefon<input name="telefon" type="tel" autoComplete="tel" className={field} /></label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">Melding<textarea name="melding" rows={5} required className={`${field} h-auto py-3`} placeholder="Fortell kort hva du trenger hjelp med …" /></label>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg">Send henvendelse</Button>
            <p className="text-xs text-ink-mute">Ved å sende godtar du vår <Link href="/personvernerklring" className="underline">personvernerklæring</Link>.</p>
          </div>
        </m.form>
      )}
    </AnimatePresence>
  );
}
