import { pt } from "./pt";
import { en } from "./en";
import type { Dictionary } from "./types";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

const dictionaries: Record<Locale, Dictionary> = {
  pt,
  en,
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries[defaultLocale];
}

export const hreflangMap: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en-US",
};
