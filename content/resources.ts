import blogData from "./data/blog.json";
import webinarData from "./data/webinars.json";
import ebookData from "./data/ebooks.json";
import docsData from "./data/docs.json";
import type { Block } from "@/components/ui/Blocks";

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  categories: string[];
  image: string;
  seoTitle: string;
  blocks: Block[];
  download?: string | null;
  youtube?: string | null;
};

export type ArticleSummary = Omit<Article, "blocks" | "seoTitle">;

const clean = (a: Article): Article => ({
  ...a,
  title: a.title.replace(/\s+/g, " ").trim(),
  categories: a.categories.length ? a.categories : ["Garnes Data"],
});

export const posts = (blogData as unknown as Article[]).map(clean);
export const webinars = (webinarData as unknown as Article[]).map(clean);
export const ebooks = (ebookData as unknown as Article[]).map(clean);

export const summarize = (a: Article): ArticleSummary => {
  const { blocks, seoTitle, ...rest } = a;
  void blocks;
  void seoTitle;
  return rest;
};

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getWebinar = (slug: string) => webinars.find((p) => p.slug === slug);
export const getEbook = (slug: string) => ebooks.find((p) => p.slug === slug);

export const blogCategories = (() => {
  const count = new Map<string, number>();
  posts.forEach((p) => p.categories.forEach((c) => count.set(c, (count.get(c) ?? 0) + 1)));
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c);
})();

const months = ["jan.", "feb.", "mars", "apr.", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."];
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${months[m - 1]} ${y}`;
};

export const readingTime = (a: Article) => {
  const words = a.blocks.reduce((n, b) => n + JSON.stringify(b).split(/\s+/).length, 0);
  return Math.max(2, Math.round(words / 200));
};

type DocEntry = { seoTitle: string; description: string; blocks: Block[] };
export const docs = docsData as unknown as Record<string, DocEntry>;
