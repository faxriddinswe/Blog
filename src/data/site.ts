import type { L10n } from "@/lib/i18n";

export const site = {
  name: "Faxriddin Baxtiyorov",
  brand: "Dasturchi kundaligi",
  email: "faxriddinswe@gmail.com",
  resume: "/resume.pdf",
  telegramBot: "https://t.me/faxriddin_askbot",
};

/** Telegram channels: programming articles link to the first, every other section to the second. */
export const channels = [
  { id: "code", href: "https://t.me/faxriddinswe", name: { uz: "Dasturlash kanali", en: "Programming channel" }, text: { uz: "Dasturlashga oid postlarim", en: "My posts about programming" } },
  { id: "thoughts", href: "https://t.me/dasturchi_hikoyasii", name: { uz: "Fikrlarim kanali", en: "Thoughts channel" }, text: { uz: "Fikrlarimni shu yerda yozaman", en: "Where I write down my thoughts" } },
] satisfies { id: string; href: string; name: L10n; text: L10n }[];

export const nav: { path: string; label: L10n }[] = [
  { path: "blog", label: { uz: "Blog", en: "Blog" } },
  { path: "about", label: { uz: "Men haqimda", en: "About me" } },
  { path: "projects", label: { uz: "Loyihalar", en: "Projects" } },
  { path: "talks", label: { uz: "Maʼruzalar", en: "Talks" } },
  { path: "certificates", label: { uz: "Sertifikatlar", en: "Certificates" } },
  { path: "coffee", label: { uz: "Qahva", en: "Coffee" } },
];

export const socials = [
  { id: "telegram", label: "Telegram", href: "https://t.me/faxriddinswe" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/faxriddinswe/" },
  { id: "github", label: "GitHub", href: "https://github.com/faxriddinswe" },
  { id: "x", label: "X", href: "https://x.com/faxriddinswe" },
  { id: "medium", label: "Medium", href: "https://medium.com/@faxriddinswe" },
] as const;

export const stack: { label: L10n; items: string }[] = [
  { label: { uz: "Tillar", en: "Languages" }, items: "Python, SQL, JavaScript, HTML/CSS" },
  { label: { uz: "Backend", en: "Backend" }, items: "FastAPI, Django, PostgreSQL, Redis, REST API" },
  { label: { uz: "Botlar va AI", en: "Bots and AI" }, items: "Telegram bots, LLM, RAG, MCP, AI agents" },
  { label: { uz: "Vositalar", en: "Tools" }, items: "Docker, Linux, Git" },
];

export const journey: { title: L10n; date: L10n }[] = [
  { title: { uz: "Forward Deployed Engineer", en: "Forward Deployed Engineer" }, date: { uz: "2026-yil oktabrdan", en: "Since October 2026" } },
  { title: { uz: "PDP University, Software Engineering", en: "PDP University, BSc Software Engineering" }, date: { uz: "2025–2029", en: "2025–2029" } },
  { title: { uz: "Frilans va masofaviy backend ishlar", en: "Freelance and remote backend work" }, date: { uz: "2024-yildan", en: "Since 2024" } },
];
