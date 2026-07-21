export const SUPPORTED_LOCALES = ["en", "he"] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = "en";

export const LOCALE_STORAGE_KEY = "soundarchitect.locale";

export function isSupportedLocale(value: string): value is SupportedLocale {
  return SUPPORTED_LOCALES.includes(value as SupportedLocale);
}

export function getDirection(locale: SupportedLocale) {
  return locale === "he" ? "rtl" : "ltr";
}
