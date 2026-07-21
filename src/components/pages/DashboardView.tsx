"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { EmptyState } from "@/components/project-management/EmptyState";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { DASHBOARD_STATS_PLACEHOLDER, RECENT_ACTIVITY_PLACEHOLDER } from "@/lib/project-management/placeholders";

const quickActionCards = [
  {
    titleKey: "dashboard.quickActionsCards.create.title",
    descriptionKey: "dashboard.quickActionsCards.create.description",
    href: "/new-project",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
    accent: "from-sky-400/20 via-cyan-400/10 to-white/[0.03]",
  },
  {
    titleKey: "dashboard.quickActionsCards.recent.title",
    descriptionKey: "dashboard.quickActionsCards.recent.description",
    href: "/projects",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7h6l2 2h8v8H4z" />
        <path d="M8 7V5h8v2" />
      </svg>
    ),
    accent: "from-indigo-400/20 via-sky-400/10 to-white/[0.03]",
  },
  {
    titleKey: "dashboard.quickActionsCards.customers.title",
    descriptionKey: "dashboard.quickActionsCards.customers.description",
    href: "/customers",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <path d="M13 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M20 8v6M23 11h-6" />
      </svg>
    ),
    accent: "from-slate-300/10 via-cyan-300/10 to-white/[0.03]",
  },
  {
    titleKey: "dashboard.quickActionsCards.analysis.title",
    descriptionKey: "dashboard.quickActionsCards.analysis.description",
    href: "/ai-analysis-center",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18" />
        <path d="M7 7l10 10" />
        <path d="M17 7 7 17" />
      </svg>
    ),
    accent: "from-cyan-400/20 via-sky-400/10 to-white/[0.03]",
  },
] as const;

const recentProjectCards = [
  {
    titleKey: "dashboard.recentProjects.cards.cityCenter.title",
    customerKey: "dashboard.recentProjects.cards.cityCenter.customer",
    statusKey: "status.analyzing",
    descriptionKey: "dashboard.recentProjects.cards.cityCenter.description",
    updatedKey: "dashboard.recentProjects.cards.cityCenter.updated",
    href: "/projects/project-001",
  },
  {
    titleKey: "dashboard.recentProjects.cards.northCampus.title",
    customerKey: "dashboard.recentProjects.cards.northCampus.customer",
    statusKey: "status.waitingForCustomer",
    descriptionKey: "dashboard.recentProjects.cards.northCampus.description",
    updatedKey: "dashboard.recentProjects.cards.northCampus.updated",
    href: "/projects/project-002",
  },
  {
    titleKey: "dashboard.recentProjects.cards.riverside.title",
    customerKey: "dashboard.recentProjects.cards.riverside.customer",
    statusKey: "status.completed",
    descriptionKey: "dashboard.recentProjects.cards.riverside.description",
    updatedKey: "dashboard.recentProjects.cards.riverside.updated",
    href: "/projects/project-003",
  },
] as const;

function QuickActionCard({
  titleKey,
  descriptionKey,
  href,
  icon,
  accent,
}: (typeof quickActionCards)[number]) {
  const { t } = useI18n();

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group h-full"
    >
      <Link
        href={href}
        className={`relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br ${accent} p-5 text-left shadow-[0_24px_52px_-36px_rgba(0,0,0,0.92)] transition-all duration-300 hover:border-white/20 hover:shadow-[0_28px_60px_-34px_rgba(0,0,0,0.95)]`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <div className="absolute -right-6 top-0 h-24 w-24 rounded-full bg-cyan-300/10 blur-3xl" />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-100 shadow-[0_16px_34px_-26px_rgba(0,0,0,0.82)] transition duration-300 group-hover:border-cyan-300/30 group-hover:bg-cyan-400/10 group-hover:text-cyan-100">
            {icon}
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 transition duration-300 group-hover:border-cyan-300/20 group-hover:text-slate-200">
            {t("dashboard.quickActionsBadge")}
          </span>
        </div>

        <div className="mt-5 space-y-2">
          <h4 className="text-lg font-semibold tracking-tight text-slate-50 transition duration-300 group-hover:text-white sm:text-[1.05rem]">
            {t(titleKey)}
          </h4>
          <p className="text-sm leading-[1.65] text-slate-300 transition duration-300 group-hover:text-slate-200">
            {t(descriptionKey)}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between pt-3">
          <span className="text-sm font-medium text-slate-400 transition duration-300 group-hover:text-slate-200">
            {t("dashboard.quickActionsOpen")}
          </span>
          <span className="text-lg text-slate-300 transition duration-300 group-hover:translate-x-0.5 group-hover:text-white">→</span>
        </div>
      </Link>
    </motion.div>
  );
}

function DashboardMetric({ title, value, subtitle }: { title: string; value: string; subtitle: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.72),rgba(8,15,28,0.88))] p-6 shadow-[0_24px_46px_-34px_rgba(0,0,0,0.92)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/20 hover:shadow-[0_28px_54px_-34px_rgba(0,0,0,0.96)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -right-10 top-0 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{title}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <p className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-[2.35rem]">{value}</p>
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(103,232,249,0.8)]" />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{subtitle}</p>
    </motion.article>
  );
}

function SectionHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-[1.35rem]">{title}</h3>
        {description ? <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

function RecentProjectCard({
  titleKey,
  customerKey,
  statusKey,
  descriptionKey,
  updatedKey,
  href,
}: (typeof recentProjectCards)[number]) {
  const { t } = useI18n();

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      className="group overflow-hidden rounded-[1.55rem] border border-white/10 bg-white/[0.03] p-4 shadow-[0_18px_36px_-28px_rgba(0,0,0,0.84)] transition hover:border-white/15 hover:bg-white/[0.05]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h4 className="truncate text-base font-semibold text-slate-50">{t(titleKey)}</h4>
          <p className="mt-1 text-sm text-slate-400">{t(customerKey)}</p>
        </div>
        <span className="shrink-0 rounded-full border border-cyan-300/15 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
          {t(statusKey)}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">{t(descriptionKey)}</p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          <span>{t("dashboard.updatedLabel")}</span>
          <span className="ms-1">{t(updatedKey)}</span>
        </div>
        <Link
          href={href}
          className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-semibold text-slate-100 transition duration-300 hover:border-cyan-300/20 hover:bg-cyan-400/10 hover:text-cyan-100"
        >
          {t("dashboard.openProject")}
        </Link>
      </div>
    </motion.article>
  );
}

export function DashboardView() {
  const { t } = useI18n();

  return (
    <Layout pageTitleKey="breadcrumbs.dashboard" breadcrumbKeys={["breadcrumbs.dashboard"]}>
      <PageHeader title={t("dashboard.title")} description={t("dashboard.description")} />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardMetric title={t("dashboard.stats.projects")} value={String(DASHBOARD_STATS_PLACEHOLDER.projects)} subtitle={t("dashboard.stats.projectsSubtitle")} />
        <DashboardMetric title={t("dashboard.stats.pending")} value={String(DASHBOARD_STATS_PLACEHOLDER.pending)} subtitle={t("dashboard.stats.pendingSubtitle")} />
        <DashboardMetric title={t("dashboard.stats.completed")} value={String(DASHBOARD_STATS_PLACEHOLDER.completed)} subtitle={t("dashboard.stats.completedSubtitle")} />
        <DashboardMetric title={t("dashboard.stats.archived")} value={String(DASHBOARD_STATS_PLACEHOLDER.archived)} subtitle={t("dashboard.stats.archivedSubtitle")} />
      </section>

      <section className="mt-7 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <article className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-7">
          <SectionHeader
            title={t("dashboard.recentActivity")}
            description={t("dashboard.recentActivityDescription")}
            action={(
              <Link href="/projects" className="text-sm font-medium text-slate-300 transition hover:text-white">
                {t("dashboard.viewAllProjects")}
              </Link>
            )}
          />

          <div className="space-y-3.5">
            {RECENT_ACTIVITY_PLACEHOLDER.map((activity) => (
              <motion.div
                key={activity.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25 }}
                className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-4 shadow-[0_18px_34px_-28px_rgba(0,0,0,0.85)] transition hover:border-white/15 hover:bg-white/[0.05]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-50">{t(activity.titleKey)}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{t(activity.descriptionKey)}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-cyan-300/10 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
                    {t("dashboard.activityBadge")}
                  </span>
                </div>
                <p className="mt-3 text-xs text-slate-400">{t(activity.timeKey)}</p>
              </motion.div>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.68),rgba(8,15,28,0.88))] p-6 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-7">
          <SectionHeader
            title={t("dashboard.quickActions")}
            description={t("dashboard.quickActionsDescription")}
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {quickActionCards.map((action) => (
              <QuickActionCard key={action.titleKey} {...action} />
            ))}
          </div>
        </article>
      </section>

      <section className="mt-8 rounded-[2rem] border border-white/10 bg-slate-950/45 p-5 shadow-[0_24px_44px_-34px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
        <SectionHeader
          title={t("dashboard.recentProjectsTitle")}
          description={t("dashboard.recentProjectsDescription")}
          action={(
            <Link
              href="/new-project"
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-cyan-400/90 px-6 text-sm font-semibold text-slate-950 shadow-[0_18px_36px_-20px_rgba(34,211,238,0.75)] transition hover:bg-cyan-300"
            >
              {t("nav.newProject")}
            </Link>
          )}
        />

        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">{t("dashboard.projectList")}</h4>
          <Link href="/projects" className="text-sm font-medium text-slate-300 transition hover:text-white">
            {t("dashboard.openProjects")}
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentProjectCards.map((project) => (
            <RecentProjectCard key={project.titleKey} {...project} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
