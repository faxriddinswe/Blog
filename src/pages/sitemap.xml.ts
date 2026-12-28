import type { APIRoute } from "astro";
import { nav } from "@/data/site";
import { href, type Lang } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";

const langs: Lang[] = ["uz", "en"];

/** Every page in both languages; new articles are added by themselves. */
export const GET: APIRoute = async ({ site }) => {
  const abs = (lang: Lang, path: string) => new URL(href(lang, path), site).href;
  const posts = Object.fromEntries(await Promise.all(langs.map(async (l) => [l, new Map((await getPosts(l)).map((p) => [`blog/${p.slug}`, p.entry.data.date]))] as const))) as Record<Lang, Map<string, Date>>;
  const urls = langs.flatMap((lang) => ["", ...nav.map((n) => n.path), ...posts[lang].keys()].map((path) => {
    const date = posts[lang].get(path);
    // An article may exist in one language only.
    const others = langs.filter((l) => !date || posts[l].has(path));
    const links = others.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, path)}"/>`).join("");
    return `<url><loc>${abs(lang, path)}</loc>${date ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>` : ""}${links}</url>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`, { headers: { "Content-Type": "application/xml" } });
};
