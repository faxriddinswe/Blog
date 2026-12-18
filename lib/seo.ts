import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/routing";
import { site } from "@/content/site";

const ogLocale: Record<Locale, string> = { uz: "uz_UZ", ru: "ru_RU", en: "en_US" };

/** Canonical + hreflang (uz/ru/en/x-default) + OpenGraph for a given page path ("" or "/projects"). */
export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
): Metadata {
  const l = locale as Locale;
  const url = (loc: string) => `${site.url}/${loc}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url(l),
      languages: {
        ...Object.fromEntries(locales.map((x) => [x, url(x)])),
        "x-default": url("uz"),
      },
    },
    openGraph: {
      type: "website",
      url: url(l),
      title,
      description,
      siteName: site.name,
      locale: ogLocale[l],
      alternateLocale: locales.filter((x) => x !== l).map((x) => ogLocale[x]),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
