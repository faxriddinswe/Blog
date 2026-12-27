export type Lang = "uz" | "en";
export type L10n = Record<Lang, string>;

/** Uzbek lives at the root, English under /en. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: "uz" as Lang } },
  { params: { lang: "en" }, props: { lang: "en" as Lang } },
];

export const href = (lang: Lang, path = "") => {
  const p = path.replace(/^\//, "");
  if (lang === "uz") return `/${p}`;
  return p ? `/en/${p}` : "/en";
};

export const months: Record<Lang, string[]> = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

export const formatDate = (iso: string, lang: Lang) => {
  const [y, m, d] = iso.split("-").map(Number);
  const month = months[lang][m - 1];
  return lang === "uz" ? `${y}-yil ${d}-${month}` : `${month} ${d}, ${y}`;
};
