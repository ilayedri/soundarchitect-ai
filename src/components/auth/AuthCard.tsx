"use client";

import type { ReactNode } from "react";

import { useI18n } from "@/components/i18n/LocaleProvider";

type AuthCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  const { t } = useI18n();

  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(56,189,248,0.1),transparent_40%)]" />
      <section className="relative w-full max-w-md rounded-3xl border border-white/15 bg-slate-950/70 p-7 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{t("app.name")}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">{title}</h1>
          <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
        </div>
        {children}
      </section>
    </main>
  );
}
