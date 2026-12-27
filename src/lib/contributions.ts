import snapshot from "@/data/contributions.json";

/** Public GitHub contribution calendar for the last year: [date, level 0-4, count]. */
export type Day = [date: string, level: number, count: number];

const URL = "https://github.com/users/faxriddinswe/contributions";

export function parse(html: string): Day[] {
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) counts.set(id, parseInt(text, 10) || 0);
  const days: Day[] = [];
  for (const [tag] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const at = (name: string) => tag.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
    const date = at("data-date");
    if (date) days.push([date, Number(at("data-level")), counts.get(at("id") ?? "") ?? 0]);
  }
  return days.sort((a, b) => a[0].localeCompare(b[0]));
}

let cached: Promise<Day[]> | undefined;
/** Fresh data on every build; the committed snapshot is used when GitHub can't be reached. */
export const getContributions = () =>
  (cached ??= fetch(URL, { signal: AbortSignal.timeout(8000) })
    .then(async (r) => {
      const days = r.ok ? parse(await r.text()) : [];
      return days.length > 300 ? days : (snapshot as Day[]);
    })
    .catch(() => snapshot as Day[]));
