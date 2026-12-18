import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales } from "@/i18n/routing";

const paths = ["", "/projects", "/certificates"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((x) => [x, `${site.url}/${x}${path}`])),
      },
    })),
  );
}
