export const LOCALES = ["en", "ku", "tr"] as const;

export type Locale = (typeof LOCALES)[number];

export type LocalizedText = Record<Locale, string>;

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  ku: "کوردی",
  tr: "Türkçe",
};

export const LOCALE_SHORT: Record<Locale, string> = {
  en: "EN",
  ku: "کو",
  tr: "TR",
};

export const RTL_LOCALES: readonly Locale[] = ["ku"];
