import { getCollection } from "astro:content";
import certificates from "@/data/certificates.json";
import offers from "@/data/offers.json";
import { href, type L10n, type Lang } from "./i18n";

export interface Item { title: string; description: string; url: string; date: string; cover: string; category: Category }

/** Blog sections, in the order they are shown. */
export const categories = {
  code: { uz: "Dasturlash", en: "Programming" },
  growth: { uz: "Shaxsiy rivojlanish", en: "Personal growth" },
  thoughts: { uz: "Fikrlarim", en: "My thoughts" },
} satisfies Record<string, L10n>;
export type Category = keyof typeof categories;

const day = (d: Date) => d.toISOString().slice(0, 10);

/** Posts in one language, newest first. Ids are "<lang>/<slug>". */
export async function getPosts(lang: Lang) {
  const posts = await getCollection("blog", (p) => p.id.startsWith(`${lang}/`));
  return posts.sort((a, b) => +b.data.date - +a.data.date).map((entry) => ({ entry, slug: entry.id.slice(3) }));
}

export async function getItems(lang: Lang): Promise<Item[]> {
  return (await getPosts(lang)).map(({ entry: { data }, slug }) => ({
    title: data.title, description: data.description, url: href(lang, `blog/${slug}`), date: day(data.date), cover: data.cover, category: data.category,
  }));
}

export type Kind = "article" | "certificate" | "offer";
export const kinds: Record<Kind, L10n> = {
  article: { uz: "Maqola", en: "Article" },
  certificate: { uz: "Sertifikat", en: "Certificate" },
  offer: { uz: "Amaliyot taklifi", en: "Internship offer" },
};
export interface Activity { kind: Kind; title: string; url: string; date: string }

/** Everything with a real date, for the activity graph on the home page. */
export async function getActivity(lang: Lang): Promise<Activity[]> {
  return [
    ...(await getItems(lang)).map((i) => ({ kind: "article" as const, title: i.title, url: i.url, date: i.date })),
    ...certificates.flatMap((c) => (c.date ? [{ kind: "certificate" as const, title: `${c.name}, ${c.issuer}`, url: href(lang, `certificates#${c.id}`), date: c.date }] : [])),
    ...offers.map((o) => ({ kind: "offer" as const, title: `${o.role[lang]}, ${o.company}`, url: href(lang, `certificates#${o.id}`), date: o.date })),
  ];
}
