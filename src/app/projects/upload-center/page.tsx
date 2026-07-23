"use client";

import { Layout } from "@/components/layout/Layout";
import { ProjectUploadCenter } from "@/components/project-management/ProjectUploadCenter";

export default function ProjectUploadCenterPage() {
  return (
    <Layout
      pageTitleKey="breadcrumbs.projects"
      breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.projects"]}
    >
      <ProjectUploadCenter />
    </Layout>
  );
}
