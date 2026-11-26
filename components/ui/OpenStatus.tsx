"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

function osloNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Oslo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const wd = parts.find((p) => p.type === "weekday")!.value;
  const h = Number(parts.find((p) => p.type === "hour")!.value);
  const min = Number(parts.find((p) => p.type === "minute")!.value);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  return { day, h: h + min / 60 };
}

/** Viser om supporten er åpen akkurat nå (norsk tid). Rendres etter mount for å unngå mismatch. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [state, setState] = useState<null | { open: boolean; text: string }>(null);
  useEffect(() => {
    const tick = () => {
      const { day, h } = osloNow();
      const { days, from, to } = site.open;
      const open = (days as readonly number[]).includes(day) && h >= from && h < to;
      let text = "Åpent nå";
      if (!open) {
        const nextToday = (days as readonly number[]).includes(day) && h < from;
        text = nextToday ? "Åpner kl. 08 i dag" : day === 5 || day === 6 ? "Åpner mandag kl. 08" : "Åpner i morgen kl. 08";
      }
      setState({ open, text });
    };
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={`inline-flex h-8 items-center gap-2 rounded-full bg-white/80 px-3 text-sm font-medium text-ink ${className}`} aria-live="polite">
      <span className="relative flex h-2.5 w-2.5">
        {state?.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cat-drift opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${state ? (state.open ? "bg-cat-drift" : "bg-ink-mute") : "bg-line"}`} />
      </span>
      <span className="min-w-[9.5rem]">{state ? state.text : site.hoursShort}</span>
    </span>
  );
}
