import { BlurHeading } from "./BlurHeading";
import { Blocks, type Block } from "./Blocks";
import { Breadcrumbs } from "./Breadcrumbs";
import { Cell } from "./Cell";
import { Button } from "./Button";

/** Mal for juridiske dokumenter og andre tekstsider. */
export function DocPage({ title, href, lead, blocks, lang }: { title: string; href: string; lead?: string; blocks: Block[]; lang?: string }) {
  return (
    <div lang={lang} className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <Breadcrumbs items={[{ label: title, href }]} />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-7 sm:p-10 lg:col-span-12 lg:p-12" aria-label={title}>
          <BlurHeading text={title} className="max-w-[22ch] text-[2.3rem] leading-[1.05] sm:text-[3.2rem]" />
          {lead && <p className="mt-5 max-w-[64ch] text-[1.06rem] leading-relaxed text-ink-soft">{lead}</p>}
        </Cell>
        <Cell tilt={false} as="article" className="p-7 sm:p-10 lg:col-span-8 lg:p-14">
          <Blocks blocks={blocks} />
        </Cell>
        <aside className="lg:col-span-4">
          <Cell className="sticky top-28 p-7" style={{ background: "color-mix(in srgb, var(--color-brand) 14%, white)" }}>
            <p className="font-display text-[1.3rem] leading-tight font-semibold">Spørsmål om dette dokumentet?</p>
            <p className="mt-2 text-sm text-ink-soft">Kontakt oss på hjelp@garnesdata.no eller 21 42 10 10.</p>
            <div className="mt-5"><Button href="/kontakt-oss" className="!h-11">Kontakt oss</Button></div>
          </Cell>
        </aside>
      </div>
    </div>
  );
}
