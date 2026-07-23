"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { isSupabaseConfigured, resolveSiteUrl } from "@/lib/env";
import { getBrowserSupabaseClient } from "@/lib/supabase/client";

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const { t } = useI18n();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const client = getBrowserSupabaseClient();

    if (!client) {
      setLoading(false);
      setError(t("global.notConfigured"));
      return;
    }

    client.auth.getSession().then(({ data, error: sessionError }) => {
      if (sessionError) {
        setError(sessionError.message);
      }
      setSession(data.session ?? null);
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, updatedSession) => {
      setSession(updatedSession ?? null);
      setUser(updatedSession?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [t]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      loading,
      error,
      signIn: async (email, password) => {
        const client = getBrowserSupabaseClient();
        if (!client) {
          throw new Error(t("global.notConfigured"));
        }

        const { error: signInError } = await client.auth.signInWithPassword({ email, password });
        if (signInError) {
          throw signInError;
        }
      },
      signUp: async (email, password) => {
        const client = getBrowserSupabaseClient();
        if (!client) {
          throw new Error(t("global.notConfigured"));
        }

        const { error: signUpError } = await client.auth.signUp({ email, password });
        if (signUpError) {
          throw signUpError;
        }
      },
      signInWithGoogle: async () => {
        const client = getBrowserSupabaseClient();
        if (!client) {
          throw new Error(t("global.notConfigured"));
        }

        const redirectTo = `${resolveSiteUrl()}/dashboard`;
        const { error: oauthError } = await client.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo,
          },
        });

        if (oauthError) {
          throw oauthError;
        }
      },
      resetPassword: async (email) => {
        const client = getBrowserSupabaseClient();
        if (!client) {
          throw new Error(t("global.notConfigured"));
        }

        const { error: resetError } = await client.auth.resetPasswordForEmail(email);
        if (resetError) {
          throw resetError;
        }
      },
      signOut: async () => {
        const client = getBrowserSupabaseClient();
        if (!client) {
          return;
        }

        const { error: signOutError } = await client.auth.signOut();
        if (signOutError) {
          throw signOutError;
        }
      },
      refreshSession: async () => {
        const client = getBrowserSupabaseClient();
        if (!client) {
          return;
        }

        const { data, error: refreshError } = await client.auth.refreshSession();
        if (refreshError) {
          throw refreshError;
        }

        setSession(data.session ?? null);
        setUser(data.session?.user ?? null);
      },
    }),
    [user, session, loading, error, t],
  );

  return (
    <AuthContext.Provider value={value}>
      {!isSupabaseConfigured ? (
        <div className="fixed bottom-4 start-1/2 z-50 -translate-x-1/2 rounded-xl border border-amber-300/35 bg-amber-500/15 px-4 py-2 text-xs font-medium text-amber-100 backdrop-blur-md">
          {t("global.notConfigured")}
        </div>
      ) : null}
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
