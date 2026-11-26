"use client";
import { AnimatePresence, m } from "framer-motion";
import { useId, useState, type FormEvent } from "react";
import { Button } from "./Button";
import { Check } from "./icons";

/** Påmelding til nyhetsbrev. Kobles til e-postverktøyet ved lansering (action-URL). */
export function NewsletterForm({ tone = "light", className = "", lang = "nb" }: { tone?: "light" | "dark"; className?: string; lang?: "nb" | "en" }) {
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");
  const uid = useId();
  const t = lang === "en" ? { label: "Email address", ph: "you@company.com", btn: "Subscribe", ok: "Thanks! Check your inbox to confirm." } : { label: "E-postadresse", ph: "deg@bedrift.no", btn: "Meld meg på", ok: "Takk! Sjekk innboksen for å bekrefte påmeldingen." };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setDone(true);
  };
  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <m.p key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex h-12 items-center gap-2 text-sm font-medium ${tone === "dark" ? "text-white" : "text-ink"}`} role="status">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-cat-drift text-white"><Check size={15} /></span>
            {t.ok}
          </m.p>
        ) : (
          <m.form key="form" exit={{ opacity: 0, y: -8 }} onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor={uid}>{t.label}</label>
            <input
              id={uid}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.ph}
              className={`h-12 min-w-0 flex-1 rounded-full px-5 text-[0.95rem] outline-none transition-shadow focus:ring-2 focus:ring-brand ${
                tone === "dark" ? "bg-white/10 text-white placeholder:text-white/40" : "bg-canvas text-ink placeholder:text-ink-mute"
              }`}
            />
            <Button type="submit" variant="brand">{t.btn}</Button>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
