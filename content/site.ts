import type { Localized } from "@/lib/i18n";

export const site = {
  name: "Faxriddin Baxtiyorov",
  handle: "faxriddinswe",
  domain: "faxriddinswe.uz",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://faxriddinswe.uz",
  role: {
    uz: "Software Engineer va AI specialist",
    ru: "Software Engineer и AI-специалист",
    en: "Software Engineer & AI specialist",
  } satisfies Localized,
  socials: {
    telegram: "https://t.me/faxriddinswe",
    linkedin: "https://linkedin.com/in/faxriddinswe",
    github: "https://github.com/faxriddinswe",
    x: "https://x.com/faxriddinswe",
  },
  // CONTENT_TODO: replace "[X]" placeholders with real numbers
  stats: {
    years: 2,
    projects: "[X]" as number | string,
    clients: "[X]" as number | string,
  },
} as const;

export const navItems = [
  "about",
  "skills",
  "projects",
  "services",
  "articles",
  "lessons",
  "certificates",
] as const;
export type NavItem = (typeof navItems)[number];
