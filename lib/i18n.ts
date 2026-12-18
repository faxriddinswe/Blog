import type { Locale } from "@/i18n/routing";

export type Localized<T = string> = Record<Locale, T>;

export function pick<T>(value: Localized<T>, locale: string): T {
  return value[(locale as Locale) in value ? (locale as Locale) : "uz"];
}

/** Shorthand to build a localized value: L(uz, ru, en). */
export const L = <T = string>(uz: T, ru: T, en: T): Localized<T> => ({ uz, ru, en });
