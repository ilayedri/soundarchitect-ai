"use client";

import { EmptyState } from "@/components/project-management/EmptyState";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

export default function SettingsPage() {
  const { t } = useI18n();

  return (
    <Layout pageTitleKey="breadcrumbs.settings" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.settings"]}>
      <PageHeader
        title={t("settings.title")}
        description={t("settings.description")}
      />

      <EmptyState
        title={t("settings.emptyTitle")}
        description={t("settings.emptyDescription")}
      />
    </Layout>
  );
}
