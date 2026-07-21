"use client";

import { useMemo, useState } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { CUSTOMER_PLACEHOLDERS } from "@/lib/customer-management/placeholders";
import { CustomerCard } from "@/components/customer-management/CustomerCard";

export function CustomersView() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");

  const filteredCustomers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return CUSTOMER_PLACEHOLDERS;
    }

    return CUSTOMER_PLACEHOLDERS.filter((customer) => {
      return [customer.companyName, customer.contactPerson, customer.phone, customer.email].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      );
    });
  }, [query]);

  return (
    <Layout pageTitleKey="breadcrumbs.customers" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.customers"]}>
      <PageHeader title={t("customers.title")} description={t("customers.description")} />

      <section className="rounded-3xl border border-white/15 bg-slate-950/55 p-5 shadow-[0_24px_44px_-34px_rgba(0,0,0,0.9)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="flex w-full max-w-2xl flex-col gap-2">
            <span className="text-sm font-medium text-slate-300">{t("customers.searchPlaceholder")}</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("customers.searchPlaceholder")}
              className="h-12 rounded-2xl border border-white/15 bg-slate-900/70 px-4 text-base text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/45 focus:ring-2 focus:ring-cyan-300/25"
            />
          </label>

          <button
            type="button"
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-cyan-400/90 px-6 text-sm font-semibold text-slate-950 shadow-[0_18px_36px_-20px_rgba(34,211,238,0.75)] transition hover:bg-cyan-300"
          >
            {t("customers.addCustomer")}
          </button>
        </div>

        <div className="mt-6">
          {filteredCustomers.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/15 bg-slate-900/40 p-8 text-center">
              <h3 className="text-lg font-semibold text-slate-100">{t("customers.emptyTitle")}</h3>
              <p className="mt-2 text-sm text-slate-400">{t("customers.emptyDescription")}</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredCustomers.map((customer) => (
                <CustomerCard key={customer.id} customer={customer} />
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}