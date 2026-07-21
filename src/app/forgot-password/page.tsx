"use client";

import Link from "next/link";
import { useState } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { useAuth } from "@/components/auth/AuthProvider";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function ForgotPasswordPage() {
  const { t } = useI18n();
  const { resetPassword, error: configError } = useAuth();

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await resetPassword(email);
      setMessage(t("auth.forgotPassword.success"));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t("auth.forgotPassword.errorFallback"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard title={t("auth.forgotPassword.title")} subtitle={t("auth.forgotPassword.subtitle")}>
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          id="forgot-email"
          label={t("auth.forgotPassword.email")}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        {configError || errorMessage ? (
          <p className="rounded-xl border border-rose-300/30 bg-rose-500/15 px-3 py-2 text-sm text-rose-200">
            {configError ?? errorMessage}
          </p>
        ) : null}

        {message ? (
          <p className="rounded-xl border border-emerald-300/30 bg-emerald-500/15 px-3 py-2 text-sm text-emerald-200">
            {message}
          </p>
        ) : null}

        <Button type="submit" loading={isSubmitting} loadingLabel={t("global.loading")} disabled={Boolean(configError)}>
          {t("auth.forgotPassword.submit")}
        </Button>
      </form>

      <div className="mt-5 text-sm text-slate-300">
        {t("auth.forgotPassword.backTo")}{" "}
        <Link href="/login" className="font-semibold transition hover:text-white">
          {t("auth.forgotPassword.login")}
        </Link>
      </div>
    </AuthCard>
  );
}
