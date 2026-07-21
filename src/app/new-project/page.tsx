"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { NewProjectForm } from "@/components/project-management/NewProjectForm";
import { PageHeader } from "@/components/ui/PageHeader";

export default function NewProjectPage() {
  const { t } = useI18n();

  return (
    <Layout
      pageTitleKey="breadcrumbs.newProject"
      breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.projects", "breadcrumbs.newProject"]}
    >
      <PageHeader
        title={t("newProject.title")}
        description={t("newProject.description")}
      />

      <NewProjectForm />
    </Layout>
  );
}
