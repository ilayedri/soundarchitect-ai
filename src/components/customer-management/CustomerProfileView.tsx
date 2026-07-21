"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { StatusBadge } from "@/components/project-management/StatusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import type { CustomerProfile } from "@/lib/customer-management/types";

type CustomerProfileViewProps = {
  customer: CustomerProfile;
};

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/15 bg-slate-950/55 p-5 shadow-[0_18px_34px_-28px_rgba(0,0,0,0.8)] sm:p-6">
      <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function CustomerProfileView({ customer }: CustomerProfileViewProps) {
  const { t } = useI18n();

  return (
    <Layout pageTitleKey="breadcrumbs.customerProfile" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.customers", "breadcrumbs.customerProfile"]}>
      <PageHeader title={customer.companyName} description={t("customers.profile.description")} />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title={t("customers.profile.companyInformation")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoItem label={t("customers.profile.companyType")} value={customer.companyType} />
            <InfoItem label={t("customers.profile.address")} value={customer.companyAddress} />
            <InfoItem label={t("customers.profile.website")} value={customer.website} />
            <InfoItem label={t("customers.profile.projectsCount")} value={String(customer.numberOfProjects)} />
            <InfoItem label={t("customers.profile.lastActivity")} value={customer.lastActivity} />
          </div>
        </SectionCard>

        <SectionCard title={t("customers.profile.contactInformation")}>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoItem label={t("customers.cards.contactPerson")} value={customer.contactPerson} />
            <InfoItem label={t("customers.profile.phone")} value={customer.phone} />
            <InfoItem label={t("customers.profile.email")} value={customer.email} />
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title={t("customers.profile.relatedProjects")}>
          <div className="space-y-3">
            {customer.relatedProjects.map((project) => (
              <div key={project.id} className="rounded-2xl border border-white/15 bg-slate-900/55 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-base font-semibold text-slate-100">{project.projectName}</p>
                    <p className="mt-1 text-xs text-slate-400">{project.lastUpdated}</p>
                  </div>
                  <StatusBadge status={project.status} />
                </div>

                <div className="mt-4">
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex h-10 items-center rounded-xl border border-white/20 bg-white/[0.04] px-4 text-sm font-semibold text-slate-100 transition hover:bg-white/[0.12]"
                  >
                    {t("customers.profile.openProject")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title={t("customers.profile.notes")}>
            <p className="text-sm leading-relaxed text-slate-300">{customer.notes || t("customers.profile.noNotes")}</p>
          </SectionCard>

          <SectionCard title={t("customers.profile.timeline")}>
            <div className="space-y-4">
              {customer.timeline.length === 0 ? (
                <p className="text-sm text-slate-400">{t("customers.profile.noTimeline")}</p>
              ) : (
                customer.timeline.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/15 bg-slate-900/55 p-4">
                    <p className="text-sm font-semibold text-slate-100">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.description}</p>
                    <p className="mt-2 text-xs text-slate-400">{item.timestamp}</p>
                  </div>
                ))
              )}
            </div>
          </SectionCard>
        </div>
      </div>
    </Layout>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-slate-900/45 p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-2 break-words text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}