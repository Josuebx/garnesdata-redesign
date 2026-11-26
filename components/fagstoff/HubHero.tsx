import { BlurHeading } from "@/components/ui/BlurHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Cell } from "@/components/ui/Cell";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Kube } from "@/components/kube/Kube";
import type { GlyphName } from "@/components/kube/glyphs";
import type { ReactNode } from "react";

/** Felles toppseksjon for Fagstoff-sidene. */
export function HubHero({ crumbs, eyebrow, title, lead, icon, color, aside }: { crumbs: { label: string; href: string }[]; eyebrow: string; title: string; lead: string; icon: GlyphName; color: string; aside?: ReactNode }) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Cell tilt={false} as="section" className={`p-7 sm:p-10 lg:p-12 ${aside ? "lg:col-span-8" : "lg:col-span-12"}`} aria-label={title}>
          <div className="flex items-center gap-4">
            <Kube name={icon} color={color} size="lg" standalone />
            <Eyebrow color={color}>{eyebrow}</Eyebrow>
          </div>
          <BlurHeading text={title} className="mt-7 max-w-[20ch] text-[2.3rem] leading-[1.04] sm:text-[3.2rem] lg:text-[3.6rem]" />
          <p className="mt-5 max-w-[60ch] text-[1.08rem] leading-relaxed text-ink-soft">{lead}</p>
        </Cell>
        {aside}
      </div>
    </>
  );
}
