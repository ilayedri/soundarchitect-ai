"use client";

import { EmptyState } from "@/components/project-management/EmptyState";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

export default function ReportsPage() {
  const { t } = useI18n();

  return (
    <Layout pageTitleKey="breadcrumbs.reports" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.reports"]}>
      <PageHeader
        title={t("reports.title")}
        description={t("reports.description")}
      />

      <EmptyState
        title={t("reports.emptyTitle")}
        description={t("reports.emptyDescription")}
      />
    </Layout>
  );
}
