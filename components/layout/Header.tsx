"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MenuCategory } from "@/content/menu";
import { Kube } from "@/components/kube/Kube";
import { ArrowRight, Chevron, Close, Menu as MenuIcon, ArrowUpRight } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";

const nav = [
  { label: "Tjenesteavtaler", href: "/tjenesteavtaler" },
  { label: "Fagstoff", href: "/fagstoff" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Support", href: "/it-support" },
  { label: "Kontakt", href: "/kontakt-oss" },
];

const heightSpring = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;

export function Header({ menu }: { menu: MenuCategory[] }) {
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Lukk menyene ved navigasjon (justerer state under render i stedet for i en effect)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMega(false);
    setMobile(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const hoverOpenedAt = useRef(0);
  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    hoverOpenedAt.current = Date.now();
    setMega(true);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 160);
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()} onPointerEnter={() => closeTimer.current && clearTimeout(closeTimer.current)}>
        <div
          className={`mx-auto flex h-16 max-w-[1320px] items-center gap-4 rounded-full bg-white/90 pl-5 pr-2.5 backdrop-blur-xl transition-shadow duration-300 ${
            scrolled || mega ? "shadow-[var(--shadow-cell)]" : "shadow-[0_1px_2px_rgb(21_23_26/0.05)]"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label="Garnes Data – til forsiden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/garnes-data-logo.svg" alt="Garnes Data" width={94} height={40} className="h-9 w-auto" />
          </Link>

          <nav aria-label="Hovedmeny" className="ml-auto hidden items-center gap-1 lg:flex">
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega-menu"
              onClick={() => {
                // En mus som nettopp åpnet menyen ved hover skal ikke lukke den igjen med klikket.
                if (mega && Date.now() - hoverOpenedAt.current < 700) return;
                setMega((v) => !v);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && openMega()}
              className={`inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[0.95rem] font-medium transition-colors ${
                mega || active("/vi-leverer") ? "bg-canvas text-ink" : "text-ink-soft hover:bg-canvas hover:text-ink"
              }`}
            >
              Vi leverer
              <Chevron size={16} className={`transition-transform duration-500 [transition-timing-function:var(--ease-spring)] ${mega ? "rotate-180" : ""}`} />
            </button>
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onPointerEnter={() => mega && scheduleClose()}
                aria-current={active(n.href) ? "page" : undefined}
                className={`inline-flex h-11 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors ${
                  active(n.href) ? "bg-canvas text-ink" : "text-ink-soft hover:bg-canvas hover:text-ink"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/english"
              hrefLang="en"
              lang="en"
              className={`ml-1 inline-flex h-11 items-center rounded-full px-3.5 text-[0.82rem] font-semibold tracking-wider ring-1 ring-inset ring-ink/10 transition-colors hover:bg-canvas ${active("/english") ? "bg-canvas" : ""}`}
            >
              EN
            </Link>
          </nav>

          <div className="hidden xl:ml-1 xl:block">
            <Button href="/kontakt-oss" variant="brand" className="!h-11 !pl-5 !pr-4">
              Book en prat
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobile(true)}
            className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-canvas lg:hidden"
            aria-label="Åpne meny"
            aria-expanded={mobile}
          >
            <MenuIcon size={20} />
          </button>
        </div>

        {/* ── Megameny ── */}
        <AnimatePresence initial={false}>
          {mega && (
            <m.div
              id="mega-menu"
              key="mega"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ height: heightSpring, opacity: { duration: 0.2 } }}
              className="mx-auto hidden max-w-[1320px] overflow-hidden lg:block"
            >
              <div className="pt-3 pb-2">
                <div className="grid grid-cols-12 gap-3 rounded-[32px] bg-canvas/95 p-3 shadow-[var(--shadow-cell-hover)] ring-1 ring-black/[0.03] backdrop-blur-xl">
                  {menu.map((c, i) => (
                    <m.div
                      key={c.key}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.03 * i }}
                      className="group/cell col-span-4 rounded-[24px] bg-white p-5"
                    >
                      <Link href={c.href} className="flex items-start gap-3.5">
                        <Kube name={c.icon} color={c.color} size="md" />
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 font-display text-[1.06rem] font-semibold text-ink">
                            {c.title}
                            <ArrowRight size={15} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover/cell:translate-x-0 group-hover/cell:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-[0.86rem] leading-snug text-ink-mute">{c.blurb}</span>
                        </span>
                      </Link>
                      {(c.items.length > 0 || c.extra.length > 0) && (
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {c.items.map((s) => (
                            <li key={s.href}>
                              <Link
                                href={s.href}
                                className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[0.84rem] font-medium text-ink transition-colors"
                                style={{ background: `color-mix(in srgb, ${c.color} 12%, white)` }}
                              >
                                <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                                {s.title}
                              </Link>
                            </li>
                          ))}
                          {c.extra.map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} className="inline-flex h-8 items-center gap-1 rounded-full px-3 text-[0.84rem] font-medium text-ink-soft ring-1 ring-inset ring-ink/10 hover:text-ink">
                                {s.title}
                                <ArrowUpRight size={13} />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </m.div>
                  ))}
                  <div className="col-span-12 flex items-center justify-between rounded-[24px] bg-ink px-6 py-4 text-white">
                    <p className="text-[0.95rem] text-white/75">
                      <span className="font-display font-semibold text-white">Usikker på hva dere trenger?</span> Vi hjelper deg å kartlegge behovene.
                    </p>
                    <div className="flex gap-2">
                      <Link href="/vi-leverer" className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-white/85 ring-1 ring-inset ring-white/20 hover:bg-white/10">
                        Se alle tjenester
                      </Link>
                      <Link href="/tjenesteavtaler" className="inline-flex h-10 items-center rounded-full bg-brand px-4 text-sm font-medium text-ink">
                        Sammenlign avtaler
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Mobilmeny ── */}
      <AnimatePresence>
        {mobile && (
          <m.div
            key="mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-canvas lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Meny"
          >
            <div className="flex h-[76px] items-center justify-between px-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/garnes-data-logo.svg" alt="Garnes Data" width={94} height={40} className="h-9 w-auto" />
              <button type="button" onClick={() => setMobile(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white" aria-label="Lukk meny">
                <Close size={20} />
              </button>
            </div>
            <m.div initial={{ y: 16 }} animate={{ y: 0 }} className="space-y-3 px-4 pb-10">
              <MobileVi menu={menu} />
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="flex h-16 items-center justify-between rounded-[22px] bg-white px-5 font-display text-lg font-semibold">
                  {n.label}
                  <ArrowRight size={18} />
                </Link>
              ))}
              <div className="flex gap-3 pt-2">
                <Link href="/english" lang="en" className="flex h-14 flex-1 items-center justify-center rounded-full bg-white font-semibold">
                  English
                </Link>
                <Link href="/kontakt-oss" className="flex h-14 flex-[2] items-center justify-center rounded-full bg-brand font-semibold text-ink">
                  Book en prat
                </Link>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileVi({ menu }: { menu: MenuCategory[] }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="rounded-[22px] bg-white">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex h-16 w-full items-center justify-between px-5 font-display text-lg font-semibold">
        Vi leverer
        <Chevron size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <m.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={heightSpring} className="overflow-hidden">
            <div className="grid gap-2 px-3 pb-3">
              {menu.map((c) => (
                <div key={c.key} className="rounded-[18px] p-3" style={{ background: `color-mix(in srgb, ${c.color} 9%, white)` }}>
                  <Link href={c.href} className="flex items-center gap-3 font-semibold">
                    <Kube name={c.icon} color={c.color} size="sm" />
                    {c.title}
                  </Link>
                  {c.items.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 pl-[48px]">
                      {c.items.map((s) => (
                        <Link key={s.href} href={s.href} className="rounded-full bg-white px-3 py-1.5 text-sm">
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
