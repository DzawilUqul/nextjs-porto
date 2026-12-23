// Periods are written by hand ("April 2024 - June 2025"), so parse them leniently.

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Months since year 0, so two dates can be compared and subtracted. */
export interface Period {
  start: number;
  end: number;
  ongoing: boolean;
}

export const thisMonth = () => {
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth();
};

export function parsePeriod(text: string | undefined): Period | null {
  if (!text) return null;
  const found = Array.from(
    text.matchAll(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(?:\d{1,2},?\s+)?(\d{4})\b/gi)
  ).map((m) => Number(m[2]) * 12 + MONTHS.indexOf(m[1].toLowerCase()));

  if (found.length === 0) return null;
  const ongoing = /\b(present|now|current|ongoing)\b/i.test(text);
  const start = found[0];
  const end = ongoing ? Math.max(start, thisMonth()) : found[found.length - 1];
  return end >= start ? { start, end, ongoing } : null;
}

/** Newest first. Entries without a readable period go last. */
export function byNewest<T>(items: T[], period: (item: T) => string | undefined): T[] {
  return items
    .map((item) => ({ item, p: parsePeriod(period(item)) }))
    .sort((a, b) => (b.p?.end ?? -1) - (a.p?.end ?? -1) || (b.p?.start ?? -1) - (a.p?.start ?? -1))
    .map(({ item }) => item);
}
