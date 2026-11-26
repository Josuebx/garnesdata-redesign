import { categories, childrenOf, categoryEntry, servicePath } from "./services";
import type { GlyphName } from "@/components/kube/glyphs";

export type MenuCategory = {
  key: string;
  title: string;
  href: string;
  color: string;
  icon: GlyphName;
  blurb: string;
  items: { title: string; href: string; icon: GlyphName }[];
  extra: { title: string; href: string }[];
};

/** Slank menystruktur som kan sendes til klientkomponenter. */
export function getMenu(): MenuCategory[] {
  return categories.map((c) => ({
    key: c.key,
    title: c.title,
    href: servicePath(categoryEntry(c.key)),
    color: c.color,
    icon: c.icon,
    blurb: c.blurb,
    items: childrenOf(c.key).map((s) => ({ title: s.menuTitle, href: servicePath(s), icon: s.icon })),
    extra: (c.crossLinks ?? []).map((l) => ({ title: l.label, href: l.href })),
  }));
}
