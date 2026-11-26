import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { BlogExplorer } from "@/components/fagstoff/BlogExplorer";
import { Cell } from "@/components/ui/Cell";
import { Counter } from "@/components/ui/SlideIn";
import { posts, blogCategories, summarize } from "@/content/resources";

export const metadata: Metadata = {
  title: "IT-bloggen – fagartikler og kundehistorier",
  description: "Fagartikler om IT-sikkerhet, Microsoft 365, KI og skytjenester, kundehistorier og tips fra rådgiverne i Garnes Data.",
  alternates: { canonical: "/blogg-artikler" },
};

export default function Blogg() {
  const cats = blogCategories.filter((c) => !["Squarespace", "Grønn IT", "Garnes Data"].includes(c)).slice(0, 8);
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }, { label: "IT-bloggen", href: "/blogg-artikler" }]}
        eyebrow="IT-bloggen"
        title="Nyttige tips, fagartikler og kundehistorier"
        lead="Rådgiverne våre skriver om det de jobber med hver dag: IT-sikkerhet, Microsoft 365, KI, skytjenester og hvordan kundene våre bruker teknologien."
        icon="blog"
        color="#F68520"
        aside={
          <Cell className="flex flex-col justify-between p-7 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 14%, white)" }}>
            <p className="text-sm font-semibold text-ink/75">I arkivet</p>
            <p className="font-display text-[4rem] leading-none font-semibold"><Counter value={posts.length} /></p>
            <p className="text-ink-soft">artikler fra rådgiverne våre</p>
          </Cell>
        }
      />
      <div className="mt-10">
        <BlogExplorer posts={posts.map(summarize)} categories={cats} />
      </div>
    </div>
  );
}
