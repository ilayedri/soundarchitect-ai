"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuthCard } from "@/components/auth/AuthCard";
import { useAuth } from "@/components/auth/AuthProvider";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const { t } = useI18n();
  const router = useRouter();
  const { signUp, error: configError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await signUp(email, password);
      setMessage(t("auth.register.success"));
      router.push("/login");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t("auth.register.errorFallback"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard title={t("auth.register.title")} subtitle={t("auth.register.subtitle")}>
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          id="register-email"
          label={t("auth.register.email")}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <Input
          id="register-password"
          label={t("auth.register.password")}
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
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
          {t("auth.register.submit")}
        </Button>
      </form>

      <div className="mt-5 text-sm text-slate-300">
        {t("auth.register.alreadyHaveAccount")}{" "}
        <Link href="/login" className="font-semibold transition hover:text-white">
          {t("auth.register.login")}
        </Link>
      </div>
    </AuthCard>
  );
}
