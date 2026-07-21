"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { useI18n } from "@/components/i18n/LocaleProvider";
import type { SupportedLocale } from "@/lib/i18n/config";
import type { TranslationKey } from "@/lib/i18n/translate";

type TopbarProps = {
  pageTitleKey: TranslationKey;
  breadcrumbKeys?: TranslationKey[];
  onOpenMobileSidebar: () => void;
};

export function Topbar({ pageTitleKey, breadcrumbKeys, onOpenMobileSidebar }: TopbarProps) {
  const { locale, setLocale, t } = useI18n();
  const safeBreadcrumbKeys = breadcrumbKeys ?? [];

  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-3 z-30 mb-6 rounded-[1.35rem] border border-white/15 bg-slate-950/55 px-4 py-4 backdrop-blur-xl sm:px-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 text-slate-200 md:hidden"
          >
            ☰
          </button>

          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-400">
              {safeBreadcrumbKeys.length > 0 ? safeBreadcrumbKeys.map((item) => t(item)).join(" / ") : t(pageTitleKey)}
            </p>
            <h1 className="truncate text-lg font-semibold tracking-tight text-slate-100 sm:text-2xl">
              {t(pageTitleKey)}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <select
            className="hidden h-10 rounded-xl border border-white/20 bg-slate-900/60 px-3 text-sm text-slate-200 outline-none md:block"
            value={locale}
            aria-label={t("language.label")}
            onChange={(event) => setLocale(event.target.value as SupportedLocale)}
          >
            <option value="en">{t("language.english")}</option>
            <option value="he">{t("language.hebrew")}</option>
          </select>

          <input
            className="hidden h-10 w-44 rounded-xl border border-white/20 bg-slate-900/60 px-3 text-sm text-slate-100 outline-none placeholder:text-slate-400 lg:block"
            placeholder={t("global.search")}
          />

          <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 text-slate-200">
            🔔
          </button>

          <Link
            href="/profile"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-slate-800/70 text-sm font-semibold text-slate-200"
          >
            UA
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
