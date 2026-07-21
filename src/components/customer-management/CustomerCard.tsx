"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { useI18n } from "@/components/i18n/LocaleProvider";
import type { CustomerSummary } from "@/lib/customer-management/types";

type CustomerCardProps = {
  customer: CustomerSummary;
};

export function CustomerCard({ customer }: CustomerCardProps) {
  const { t } = useI18n();

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="group rounded-3xl border border-white/15 bg-slate-950/55 p-5 shadow-[0_18px_34px_-28px_rgba(0,0,0,0.8)] transition hover:border-cyan-300/30 hover:bg-slate-950/75"
    >
      <Link href={`/customers/${customer.id}`} className="block">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-slate-100">{customer.companyName}</h3>
            <p className="mt-1 text-sm text-slate-400">{customer.contactPerson}</p>
          </div>

          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[0.04] text-xs font-semibold text-cyan-100 transition group-hover:border-cyan-300/35">
            {customer.companyName.slice(0, 2).toUpperCase()}
          </div>
        </div>

        <div className="mt-5 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{t("customers.cards.phone")}</p>
            <p className="mt-1 truncate text-slate-100">{customer.phone}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{t("customers.cards.email")}</p>
            <p className="mt-1 truncate text-slate-100">{customer.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{t("customers.cards.numberOfProjects")}</p>
            <p className="mt-1 text-slate-100">{customer.numberOfProjects}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{t("customers.cards.lastActivity")}</p>
            <p className="mt-1 text-slate-100">{customer.lastActivity}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs font-medium text-slate-400">{t("customers.cards.companyName")}</span>
          <span className="inline-flex h-10 items-center rounded-xl border border-white/20 bg-white/[0.04] px-4 text-sm font-semibold text-slate-100 transition group-hover:bg-white/[0.12]">
            Quick Open
          </span>
        </div>
      </Link>
    </motion.article>
  );
}