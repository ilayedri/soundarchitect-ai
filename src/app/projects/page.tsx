"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { ProjectTable } from "@/components/project-management/ProjectTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { PROJECT_PLACEHOLDERS } from "@/lib/project-management/placeholders";

export default function ProjectsPage() {
  const { t } = useI18n();

  return (
    <Layout pageTitleKey="breadcrumbs.projects" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.projects"]}>
      <PageHeader
        title={t("projects.title")}
        description={t("projects.description")}
      />

      <ProjectTable projects={PROJECT_PLACEHOLDERS} />
    </Layout>
  );
}
