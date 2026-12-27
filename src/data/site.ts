import type { L10n } from "@/lib/i18n";

export const site = {
  name: "Faxriddin Baxtiyorov",
  brand: "faxriddin.",
  email: "faxriddinbaxtiyorov077@gmail.com",
  resume: "/resume.pdf",
  telegramBot: "https://t.me/faxriddin_askbot",
  channel: "https://t.me/faxriddinswe",
};

export const nav: { path: string; label: L10n }[] = [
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
  { title: { uz: "Software Engineer", en: "Software Engineer" }, date: { uz: "2026-yil oktabrdan", en: "Since October 2026" } },
  { title: { uz: "PDP University, Software Engineering", en: "PDP University, BSc Software Engineering" }, date: { uz: "2025–2029", en: "2025–2029" } },
  { title: { uz: "Frilans va masofaviy backend ishlar", en: "Freelance and remote backend work" }, date: { uz: "2024-yildan", en: "Since 2024" } },
];

/** Articles that live elsewhere. Full posts go in src/content/blog instead. */
export const externalArticles: { title: L10n; url: string; date: string; cover: string; platform: "Medium" | "LinkedIn" }[] = [
  { platform: "LinkedIn", date: "2026-09-09", cover: "ai-thinking", title: { uz: "AI inson tafakkuriga qanday taʼsir qilmoqda", en: "How AI is affecting the way we think" }, url: "https://www.linkedin.com/posts/faxriddinswe_httpslnkding7xwbxrj-bu-postda-open-activity-7503313697482801152-9yAD" },
  { platform: "LinkedIn", date: "2026-09-05", cover: "andrew-ng", title: { uz: "Andrew Ng: AI haqida vahimaga berilmang", en: "Andrew Ng: don’t panic about AI" }, url: "https://www.linkedin.com/posts/faxriddinswe_aimastava-ai-ainews-activity-7502014445179600896-b31B" },
  { platform: "LinkedIn", date: "2026-09-04", cover: "https", title: { uz: "HTTPS qanday ishlaydi, komiks koʻrinishida", en: "How HTTPS works, explained as a comic" }, url: "https://www.linkedin.com/posts/faxriddinswe_how-https-works-activity-7501526190885679104-6M7W" },
  { platform: "LinkedIn", date: "2026-07-25", cover: "fundamentals", title: { uz: "AI davrida fundamental bilimlar nega muhim", en: "Why fundamentals matter in the AI era" }, url: "https://www.linkedin.com/posts/faxriddinswe_hozirgi-ai-davrida-koproq-kod-yozish-muhim-activity-7486718005616373760-1EV4" },
  { platform: "LinkedIn", date: "2026-06-28", cover: "start-doing", title: { uz: "Start doing and keep going!", en: "Start doing and keep going!" }, url: "https://www.linkedin.com/posts/faxriddinswe_start-doing-and-keep-going-activity-7476957739622154240-TcqI" },
  { platform: "Medium", date: "2026-04-17", cover: "naval", title: { uz: "The Almanack of Naval Ravikant", en: "The Almanack of Naval Ravikant" }, url: "https://medium.com/@faxriddinswe/the-almanack-of-naval-ravikant-bdb655ccf528" },
];
