"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { useAuth } from "@/components/auth/AuthProvider";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn, error: configError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nextPath = searchParams.get("next") || "/dashboard";

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await signIn(email, password);
      router.push(nextPath);
      router.refresh();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t("auth.login.errorFallback"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard title={t("auth.login.title")} subtitle={t("auth.login.subtitle")}>
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          id="login-email"
          label={t("auth.login.email")}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Input
          id="login-password"
          label={t("auth.login.password")}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {configError || errorMessage ? (
          <p className="rounded-xl border border-rose-300/30 bg-rose-500/15 px-3 py-2 text-sm text-rose-200">
            {configError ?? errorMessage}
          </p>
        ) : null}

        <Button type="submit" loading={isSubmitting} loadingLabel={t("global.loading")} disabled={Boolean(configError)}>
          {t("auth.login.submit")}
        </Button>
      </form>

      <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
        <Link href="/forgot-password" className="transition hover:text-white">
          {t("auth.login.forgotPassword")}
        </Link>
        <Link href="/register" className="font-semibold transition hover:text-white">
          {t("auth.login.createAccount")}
        </Link>
      </div>
    </AuthCard>
  );
}
