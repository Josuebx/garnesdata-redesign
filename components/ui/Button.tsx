"use client";
import Link from "next/link";
import { m } from "framer-motion";
import type { ComponentProps, ReactNode, PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, Download, Mail, Phone } from "./icons";

const iconMap = { arrow: ArrowRight, up: ArrowUpRight, download: Download, mail: Mail, phone: Phone } as const;

const MotionLink = m.create(Link);

type Variant = "brand" | "dark" | "light" | "outline";
const styles: Record<Variant, string> = {
  brand: "bg-brand text-ink shadow-[0_1px_0_rgb(255_255_255/0.35)_inset,0_6px_18px_-6px_rgb(246_133_32/0.65)]",
  dark: "bg-ink text-white",
  light: "bg-white text-ink shadow-[var(--shadow-cell)]",
  outline: "bg-transparent text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/30",
};

type Props = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  icon?: keyof typeof iconMap;
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

const spring = { type: "spring", stiffness: 520, damping: 26 } as const;

function track(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--bx", `${e.clientX - r.left}px`);
  el.style.setProperty("--by", `${e.clientY - r.top}px`);
}

/** Rundet knapp med spotlight som følger musen, ikon-bytte og spring ved trykk. */
export function Button({ href, children, variant = "brand", icon = "arrow", size = "md", className = "", type = "button", onClick, disabled, ...rest }: Props) {
  const Icon = iconMap[icon];
  const cls = `btn relative inline-flex select-none items-center gap-2.5 overflow-hidden rounded-full font-medium whitespace-nowrap ${
    size === "lg" ? "h-14 pl-7 pr-6 text-[1.02rem]" : "h-12 pl-6 pr-5 text-[0.95rem]"
  } ${styles[variant]} ${disabled ? "opacity-50 pointer-events-none" : ""} ${className}`;
  const inner = (
    <>
      <span className="btn-spot pointer-events-none absolute inset-0" />
      <span className="relative">{children}</span>
      <span className="relative grid h-5 w-5 place-items-center overflow-hidden" aria-hidden="true">
        <span className="btn-icon-a col-start-1 row-start-1"><Icon size={18} /></span>
        <span className="btn-icon-b col-start-1 row-start-1"><Icon size={18} /></span>
      </span>
    </>
  );
  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.95 },
    transition: spring,
    onPointerMove: track,
  };
  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <m.a href={href} className={cls} {...motionProps} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={rest["aria-label"]}>
          {inner}
        </m.a>
      );
    }
    return (
      <MotionLink href={href as ComponentProps<typeof Link>["href"]} className={cls} {...motionProps} aria-label={rest["aria-label"]}>
        {inner}
      </MotionLink>
    );
  }
  return (
    <m.button type={type} onClick={onClick} disabled={disabled} className={cls} {...motionProps} aria-label={rest["aria-label"]}>
      {inner}
    </m.button>
  );
}
