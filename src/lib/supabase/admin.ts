import { createClient } from "@supabase/supabase-js";

import {
  isSupabaseConfigured,
  requireSupabasePublicEnv,
  requireSupabaseServiceRoleKey,
} from "@/lib/env";
import type { Database } from "@/lib/supabase/database.types";

let adminClient: ReturnType<typeof createClient<Database>> | null = null;

export function getSupabaseAdminClient() {
  if (!isSupabaseConfigured) {
    return null;
  }

  if (adminClient) {
    return adminClient;
  }

  const { url } = requireSupabasePublicEnv();
  const serviceRoleKey = requireSupabaseServiceRoleKey();

  adminClient = createClient<Database>(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return adminClient;
}
