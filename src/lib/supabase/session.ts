import type { User } from "@supabase/supabase-js";

import { getServerSupabaseClient } from "@/lib/supabase/server";

export async function getServerSession() {
  const supabase = await getServerSupabaseClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}

export async function getServerUser(): Promise<User | null> {
  const supabase = await getServerSupabaseClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ?? null;
}

export async function isServerAuthenticated() {
  const user = await getServerUser();
  return Boolean(user);
}
