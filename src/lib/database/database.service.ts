import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";

export class DatabaseService {
  constructor(private readonly client: SupabaseClient<Database>) {}

  get supabase() {
    return this.client;
  }

  async notImplemented<T>(operation: string): Promise<T> {
    throw new Error(`${operation} is not implemented yet.`);
  }
}
