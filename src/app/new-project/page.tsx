"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { NewProjectForm } from "@/components/project-management/NewProjectForm";

export default function NewProjectPage() {
  const { t } = useI18n();

  return (
    <Layout
      pageTitleKey="breadcrumbs.newProject"
      breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.projects", "breadcrumbs.newProject"]}
    >
      <div className="mb-5 rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-4 shadow-[0_18px_45px_-34px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">{t("newProject.title")}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300 sm:text-base">{t("newProject.description")}</p>
      </div>

      <NewProjectForm />
    </Layout>
  );
}
