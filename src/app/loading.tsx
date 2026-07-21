"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";

export default function Loading() {
  const { t } = useI18n();

  return (
    <main className="grid min-h-screen place-items-center">
      <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-slate-950/70 px-5 py-3 shadow-sm backdrop-blur-xl">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-500 border-t-cyan-300" />
        <p className="text-sm font-medium text-slate-200">{t("global.loadingWorkspace")}</p>
      </div>
    </main>
  );
}
