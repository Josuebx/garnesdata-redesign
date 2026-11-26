"use client";
import { m, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

const spring = { type: "spring", stiffness: 260, damping: 22, mass: 0.9 } as const;

/** Glir inn i cellen sin med spring når den blir synlig. */
export function SlideIn({ children, delay = 0, className = "", from = "bottom" }: { children: ReactNode; delay?: number; className?: string; from?: "bottom" | "left" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const initial = from === "bottom" ? { y: "105%", opacity: 0 } : { x: -24, opacity: 0 };
  return (
    <span ref={ref} className={`inline-flex overflow-hidden align-bottom ${className}`}>
      <m.span className="inline-flex" initial={initial} animate={inView ? { y: 0, x: 0, opacity: 1 } : initial} transition={{ ...spring, delay }}>
        {children}
      </m.span>
    </span>
  );
}

const fmt = new Intl.NumberFormat("nb-NO");

/** Tall som teller opp med spring og glir inn i cellen. */
export function Counter({ value, prefix = "", suffix = "", className = "" }: { value: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const mv = useMotionValue(0);
  const sp = useSpring(mv, { stiffness: 70, damping: 18 });
  const text = useTransform(sp, (v) => fmt.format(Math.round(v)));
  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);
  const pre = prefix.replace(/ $/, "\u00a0");
  const suf = suffix.replace(/^ /, "\u00a0");
  return (
    <span ref={ref} className={`inline-flex overflow-hidden align-bottom ${className}`}>
      <span className="sr-only">{`${prefix}${fmt.format(value)}${suffix}`}</span>
      <m.span aria-hidden="true" className="inline-flex tabular-nums" initial={{ y: "105%" }} animate={inView ? { y: 0 } : { y: "105%" }} transition={spring}>
        {pre}
        <m.span>{text}</m.span>
        {suf}
      </m.span>
    </span>
  );
}
