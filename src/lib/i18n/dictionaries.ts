import en from "../../../locales/en/common";
import he from "../../../locales/he/common";

import type { SupportedLocale } from "@/lib/i18n/config";

export const dictionaries = {
  en,
  he,
} as const;

export type TranslationDictionary = typeof en;

export function getDictionary(locale: SupportedLocale) {
  return dictionaries[locale] ?? dictionaries.en;
}
