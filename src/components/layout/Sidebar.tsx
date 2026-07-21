"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import type { TranslationKey } from "@/lib/i18n/translate";

type SidebarProps = {
  className?: string;
  collapsed?: boolean;
  mobile?: boolean;
  onCloseMobile?: () => void;
};

type NavItem = {
  labelKey: TranslationKey;
  href: string;
  icon: ReactNode;
  matchPaths?: string[];
  queryMatch?: { key: string; value: string };
};

type NavSection = {
  titleKey: TranslationKey;
  items: NavItem[];
};

function NavIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

const navSections: NavSection[] = [
  {
    titleKey: "sidebar.sections.workspace",
    items: [
      { labelKey: "nav.dashboard", href: "/dashboard", icon: <NavIcon path="M3 12 12 4l9 8v8H3z" />, matchPaths: ["/", "/dashboard"] },
      { labelKey: "nav.newProject", href: "/new-project", icon: <NavIcon path="M12 5v14M5 12h14" /> },
      { labelKey: "nav.projects", href: "/projects", icon: <NavIcon path="M4 7h16M4 12h16M4 17h16" />, matchPaths: ["/projects"] },
    ],
  },
  {
    titleKey: "sidebar.sections.clients",
    items: [
      { labelKey: "nav.customers", href: "/customers", icon: <NavIcon path="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M16 3.1a4 4 0 0 1 0 7.8M23 21v-2a4 4 0 0 0-3-3.85" />, matchPaths: ["/customers"] },
    ],
  },
  {
    titleKey: "sidebar.sections.aiTools",
    items: [
      { labelKey: "nav.aiAssistant", href: "/dashboard?tool=assistant", icon: <NavIcon path="M9 12h6M8 8h8M8 16h5M7 3h10l4 4v10l-4 4H7l-4-4V7z" />, matchPaths: ["/dashboard"], queryMatch: { key: "tool", value: "assistant" } },
      { labelKey: "nav.imageAnalysis", href: "/dashboard?tool=image-analysis", icon: <NavIcon path="M4 5h16v14H4zM4 15l4-4 3 3 5-5 4 4" />, matchPaths: ["/dashboard"], queryMatch: { key: "tool", value: "image-analysis" } },
      { labelKey: "nav.recommendations", href: "/dashboard?tool=recommendations", icon: <NavIcon path="M12 3v18M3 12h18M7 7l10 10M17 7 7 17" />, matchPaths: ["/dashboard"], queryMatch: { key: "tool", value: "recommendations" } },
      { labelKey: "nav.aiAnalysisCenter", href: "/ai-analysis-center", icon: <NavIcon path="M4 4h16v16H4zM7 8h10M7 12h10M7 16h6" />, matchPaths: ["/ai-analysis-center"] },
    ],
  },
  {
    titleKey: "sidebar.sections.products",
    items: [
      { labelKey: "nav.productLibrary", href: "/projects?view=products", icon: <NavIcon path="M4 7h16v12H4zM9 7V5h6v2" />, matchPaths: ["/projects"], queryMatch: { key: "view", value: "products" } },
    ],
  },
  {
    titleKey: "sidebar.sections.documents",
    items: [
      { labelKey: "nav.reports", href: "/reports", icon: <NavIcon path="M7 3h8l4 4v14H7zM15 3v4h4" /> },
      { labelKey: "nav.proposals", href: "/reports?tab=proposals", icon: <NavIcon path="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />, matchPaths: ["/reports"], queryMatch: { key: "tab", value: "proposals" } },
    ],
  },
  {
    titleKey: "sidebar.sections.system",
    items: [
      { labelKey: "nav.settings", href: "/settings", icon: <NavIcon path="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9 4-2.2.7a7.8 7.8 0 0 1-.7 1.8l1.3 1.9-2.1 2.1-1.9-1.3a7.8 7.8 0 0 1-1.8.7L12 21l-1.6-2.3a7.8 7.8 0 0 1-1.8-.7l-1.9 1.3-2.1-2.1 1.3-1.9a7.8 7.8 0 0 1-.7-1.8L3 12l2.2-.7a7.8 7.8 0 0 1 .7-1.8L4.6 7.6l2.1-2.1 1.9 1.3a7.8 7.8 0 0 1 1.8-.7L12 3l1.6 2.3a7.8 7.8 0 0 1 1.8.7l1.9-1.3 2.1 2.1-1.3 1.9a7.8 7.8 0 0 1 .7 1.8Z" /> },
      { labelKey: "nav.profile", href: "/profile", icon: <NavIcon path="M20 21a8 8 0 1 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" /> },
      { labelKey: "nav.language", href: "/settings?panel=language", icon: <NavIcon path="M4 5h16M12 5c3.9 4.5 3.9 9.5 0 14M12 5c-3.9 4.5-3.9 9.5 0 14M4 19h16" />, matchPaths: ["/settings"], queryMatch: { key: "panel", value: "language" } },
    ],
  },
];

export function Sidebar({ className = "", collapsed = false, mobile = false, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useI18n();

  const isItemActive = (item: NavItem) => {
    const pathCandidates = item.matchPaths ?? [item.href.split("?")[0]];
    const pathMatches = pathCandidates.some((basePath) => pathname === basePath || pathname.startsWith(`${basePath}/`));

    if (!pathMatches) {
      return false;
    }

    if (!item.queryMatch) {
      return true;
    }

    return searchParams.get(item.queryMatch.key) === item.queryMatch.value;
  };

  return (
    <motion.aside
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-[2rem] border border-white/15 bg-slate-950/65 p-4 backdrop-blur-2xl ${
        mobile
          ? "h-[calc(100vh-2rem)] w-[290px]"
          : `hidden h-[calc(100vh-3rem)] md:sticky md:top-6 md:flex ${collapsed ? "md:w-[96px]" : "md:w-[290px]"}`
      } ${className}`}
    >
      <div className="flex h-full flex-col">
        <div className="mb-7 flex items-center gap-3 px-2">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-slate-800/70 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200">
            {t("sidebar.logo")}
          </div>
          {(!collapsed || mobile) && (
            <div>
              <p className="text-sm font-semibold text-slate-50">{t("app.name")}</p>
              <p className="text-xs text-slate-400">{t("sidebar.enterprise")}</p>
            </div>
          )}

          {mobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="ms-auto rounded-xl border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-slate-300"
            >
              {t("sidebar.close")}
            </button>
          )}
        </div>

        <nav className="space-y-5 overflow-y-auto pe-1">
          {navSections.map((section) => (
            <div key={section.titleKey}>
              {(!collapsed || mobile) && (
                <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {t(section.titleKey)}
                </p>
              )}

              <div className="space-y-1.5">
                {section.items.map((item) => {
                  const active = isItemActive(item);

                  return (
                    <Link
                      key={`${section.titleKey}-${item.labelKey}`}
                      href={item.href}
                      title={collapsed && !mobile ? t(item.labelKey) : undefined}
                      onClick={() => {
                        if (mobile && onCloseMobile) {
                          onCloseMobile();
                        }
                      }}
                      className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-start text-sm font-medium transition-all duration-200 ${
                        active
                          ? "bg-cyan-500/20 text-cyan-100 shadow-[0_10px_30px_-16px_rgba(56,189,248,0.45)]"
                          : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border transition ${active ? "border-cyan-300/40 bg-cyan-400/12" : "border-white/10 bg-white/[0.03] group-hover:border-white/25"}`}>
                        {item.icon}
                      </span>

                      {(!collapsed || mobile) ? (
                        <span className="truncate">{t(item.labelKey)}</span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-white/15 bg-slate-900/60 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-slate-800/80 text-xs font-semibold text-slate-200">
              UA
            </div>
            {(!collapsed || mobile) && (
              <div>
                <p className="text-sm font-semibold text-slate-100">{t("sidebar.userProfile")}</p>
                <p className="text-xs text-slate-400">{t("sidebar.userRole")}</p>
              </div>
            )}
          </div>

          {(!collapsed || mobile) && (
            <>
              <div className="my-3 h-px bg-white/10" />
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{t("sidebar.notifications")}</span>
                <span className="rounded-full bg-cyan-500/25 px-2 py-0.5 text-[10px] font-semibold text-cyan-100">3</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">{t("sidebar.version")}</p>
            </>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
