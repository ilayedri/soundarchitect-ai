"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { EmptyState } from "@/components/project-management/EmptyState";
import { Tabs, type TabItem } from "@/components/project-management/Tabs";
import { PageHeader } from "@/components/ui/PageHeader";

type ProjectDetailsViewProps = {
  projectId: string;
};

export function ProjectDetailsView({ projectId }: ProjectDetailsViewProps) {
  const { t } = useI18n();

  const tabItems: TabItem[] = [
    {
      id: "overview",
      labelKey: "projectDetails.tabs.overview",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.overviewTitle")}
          description={t("projectDetails.placeholders.overviewDescription")}
        />
      ),
    },
    {
      id: "images",
      labelKey: "projectDetails.tabs.images",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.imagesTitle")}
          description={t("projectDetails.placeholders.imagesDescription")}
        />
      ),
    },
    {
      id: "customer-notes",
      labelKey: "projectDetails.tabs.customerNotes",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.notesTitle")}
          description={t("projectDetails.placeholders.notesDescription")}
        />
      ),
    },
    {
      id: "ai-analysis",
      labelKey: "projectDetails.tabs.aiAnalysis",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.aiTitle")}
          description={t("projectDetails.placeholders.aiDescription")}
        />
      ),
    },
    {
      id: "equipment",
      labelKey: "projectDetails.tabs.equipment",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.equipmentTitle")}
          description={t("projectDetails.placeholders.equipmentDescription")}
        />
      ),
    },
    {
      id: "reports",
      labelKey: "projectDetails.tabs.reports",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.reportsTitle")}
          description={t("projectDetails.placeholders.reportsDescription")}
        />
      ),
    },
    {
      id: "history",
      labelKey: "projectDetails.tabs.history",
      content: (
        <EmptyState
          title={t("projectDetails.placeholders.historyTitle")}
          description={t("projectDetails.placeholders.historyDescription")}
        />
      ),
    },
  ];

  return (
    <Layout
      pageTitleKey="breadcrumbs.projectDetails"
      breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.projects", "breadcrumbs.projectDetails"]}
    >
      <PageHeader
        title={`${t("projectDetails.title")} · ${projectId}`}
        description={t("projectDetails.description")}
      />

      <Tabs items={tabItems} />
    </Layout>
  );
}