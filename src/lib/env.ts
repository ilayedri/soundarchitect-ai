import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  OPENAI_API_KEY: z.string().min(1).optional(),
  OPENAI_MODEL: z.string().min(1).optional(),
  AI_PROVIDER: z.enum(["openai", "anthropic", "google-gemini", "azure-openai"]).optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid environment configuration: ${parsed.error.message}`);
}

export const env = parsed.data;

export const isSupabaseConfigured = Boolean(
  env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export function requireSupabasePublicEnv() {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase public credentials are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Supabase public credentials are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  return {
    url,
    anonKey,
  };
}

export function resolveSiteUrl() {
  const configured = env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return configured;
  }

  return "http://localhost:3000";
}

export function requireSupabaseServiceRoleKey() {
  const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    throw new Error(
      "Supabase service role key is missing. Set SUPABASE_SERVICE_ROLE_KEY.",
    );
  }

  return serviceRoleKey;
}

export function requireOpenAIKey() {
  const openAIKey = env.OPENAI_API_KEY;

  if (!openAIKey) {
    throw new Error("OpenAI API key is missing. Set OPENAI_API_KEY.");
  }

  return openAIKey;
}

export function resolveOpenAIModel() {
  return env.OPENAI_MODEL ?? "gpt-5.5";
}

export function resolveAIProvider() {
  return env.AI_PROVIDER ?? "openai";
}
