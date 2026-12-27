import { getCollection } from "astro:content";
import { externalArticles } from "@/data/site";
import certificates from "@/data/certificates.json";
import offers from "@/data/offers.json";
import { href, type L10n, type Lang } from "./i18n";

export interface Item { title: string; description?: string; url: string; date: string; cover: string; platform?: string }

const day = (d: Date) => d.toISOString().slice(0, 10);

export async function getItems(lang: Lang): Promise<Item[]> {
  const posts = (await getCollection("blog")).sort((a, b) => +b.data.date - +a.data.date).map((p) => ({
    title: p.data.title, description: p.data.description, url: href(lang, `blog/${p.id}`), date: day(p.data.date), cover: p.data.cover,
  }));
  const external = externalArticles.map((a) => ({ title: a.title[lang], url: a.url, date: a.date, cover: a.cover, platform: a.platform }));
  // Stable sort keeps same-day posts in publish order.
  return [...posts, ...external].sort((a, b) => b.date.localeCompare(a.date));
}

export type Kind = "article" | "certificate" | "offer";
export const kinds: Record<Kind, L10n> = {
  article: { uz: "Maqola", en: "Article" },
  certificate: { uz: "Sertifikat", en: "Certificate" },
  offer: { uz: "Amaliyot taklifi", en: "Internship offer" },
};
export interface Activity { kind: Kind; title: string; url: string; date: string }

/** Everything with a real date, newest first, grouped by year for the home page. */
export async function getActivityByYear(lang: Lang): Promise<[string, Activity[]][]> {
  const all: Activity[] = [
    ...(await getItems(lang)).map((i) => ({ kind: "article" as const, title: i.title, url: i.url, date: i.date })),
    ...certificates.flatMap((c) => (c.date ? [{ kind: "certificate" as const, title: `${c.name}, ${c.issuer}`, url: href(lang, `certificates#${c.id}`), date: c.date }] : [])),
    ...offers.map((o) => ({ kind: "offer" as const, title: `${o.role[lang]}, ${o.company}`, url: href(lang, `certificates#${o.id}`), date: o.date })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const years = new Map<string, Activity[]>();
  for (const a of all) years.set(a.date.slice(0, 4), [...(years.get(a.date.slice(0, 4)) ?? []), a]);
  return [...years];
}
