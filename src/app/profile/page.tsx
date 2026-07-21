"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthProvider";

export default function ProfilePage() {
  const { t } = useI18n();
  const { user, loading, signOut } = useAuth();

  return (
    <Layout pageTitleKey="breadcrumbs.profile" breadcrumbKeys={["breadcrumbs.dashboard", "breadcrumbs.profile"]}>
      <PageHeader
        title={t("profile.title")}
        description={t("profile.description")}
      />

      <section className="rounded-3xl border border-white/15 bg-slate-950/55 p-6 shadow-[0_24px_48px_-36px_rgba(0,0,0,0.9)]">
        {loading ? (
          <p className="text-sm text-slate-300">{t("profile.loading")}</p>
        ) : (
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <span className="font-semibold text-slate-100">{t("profile.userId")}:</span> {user?.id ?? "-"}
            </p>
            <p>
              <span className="font-semibold text-slate-100">{t("profile.email")}:</span> {user?.email ?? "-"}
            </p>
            <p>
              <span className="font-semibold text-slate-100">{t("profile.lastSignIn")}:</span>{" "}
              {user?.last_sign_in_at ?? "-"}
            </p>
          </div>
        )}

        <div className="mt-6 max-w-[220px]">
          <Button
            type="button"
            onClick={async () => {
              await signOut();
              window.location.href = "/login";
            }}
          >
            {t("profile.signOut")}
          </Button>
        </div>
      </section>
    </Layout>
  );
}
