"use client";

import { useState, type ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import type { TranslationKey } from "@/lib/i18n/translate";

type LayoutProps = {
  children: ReactNode;
  pageTitleKey: TranslationKey;
  breadcrumbKeys: TranslationKey[];
};

export function Layout({ children, pageTitleKey, breadcrumbKeys }: LayoutProps) {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const safeBreadcrumbKeys = breadcrumbKeys ?? [];

  return (
    <main className="relative min-h-screen overflow-hidden p-3 sm:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_5%,rgba(56,189,248,0.12),transparent_40%),radial-gradient(circle_at_88%_90%,rgba(99,102,241,0.14),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:54px_54px] opacity-[0.18]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,0,0,0.45),transparent_60%)]" />

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="p-4" onClick={(event) => event.stopPropagation()}>
            <Sidebar mobile onCloseMobile={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-4 md:flex-row">
        <div className="hidden md:block">
          <Sidebar collapsed={collapsed} />
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="mt-2 w-full rounded-xl border border-white/20 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:text-white"
          >
            {collapsed ? t("sidebar.expand") : t("sidebar.collapse")}
          </button>
        </div>

        <section className="min-w-0 flex-1">
          <Topbar
            pageTitleKey={pageTitleKey}
            breadcrumbKeys={safeBreadcrumbKeys}
            onOpenMobileSidebar={() => setMobileOpen(true)}
          />
          <div className="mx-auto w-full max-w-[1200px]">{children}</div>
        </section>
      </div>
    </main>
  );
}
