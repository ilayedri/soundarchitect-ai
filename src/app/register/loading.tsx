"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";

export default function RegisterLoading() {
  const { t } = useI18n();

  return <div className="grid min-h-screen place-items-center text-sm text-slate-300">{t("loadingPages.register")}</div>;
}
