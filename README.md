# SoundArchitect AI

SoundArchitect AI is a Next.js 15 application with TypeScript, Tailwind CSS, App Router, Framer Motion, and Supabase authentication infrastructure.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Run production server
- `npm run lint` - Run ESLint

## Supabase Environment Variables

Required in local `.env.local` and in Vercel (Production/Preview/Development where relevant):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL`

Recommended values by environment:

- Local `NEXT_PUBLIC_SITE_URL`: `http://localhost:3000`
- Production `NEXT_PUBLIC_SITE_URL`: `https://soundarchitect-ai.vercel.app`

## AI Environment Variables

Required for production AI image analysis:

- `AI_PROVIDER` (currently `openai`)
- `OPENAI_API_KEY`
- `OPENAI_MODEL` (for example `gpt-5.5`)

Example local values:

```bash
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-5.5
```

## AI Architecture (Provider Pattern)

The first production AI feature is implemented with provider-based clean architecture under `src/lib/ai`:

- `types.ts`: domain contracts and strongly typed analysis models (`ProjectAnalysis`, `EnvironmentAnalysis`, `AcousticAnalysis`, `ExistingEquipment`, `RiskAssessment`, `RecommendedQuestions`, `ConfidenceScore`).
- `provider.ts`: `AIProvider` abstraction and provider factory (`createAIProvider`).
- `openai.ts`: `OpenAIProvider` implementation using OpenAI Responses API (Vision workflow).
- `prompts.ts`: centralized prompt templates. No prompt duplication in UI or routes.
- `parser.ts`: strict JSON parsing and schema validation for model outputs.
- `analysis.ts`: provider-agnostic orchestration and standardized error mapping.

API boundary:

- `src/app/api/ai/analyze-images/route.ts` accepts uploaded images, validates input, resolves provider from env, executes analysis via `AIProvider`, and returns typed JSON.

UI boundary:

- `src/components/ai-analysis-center/AIAnalysisCenterView.tsx` calls only the internal API route. It never calls OpenAI directly.

### Adding Future Providers

To add Gemini, Anthropic, or Azure OpenAI later:

1. Implement a new provider class that satisfies `AIProvider`.
2. Register it in `createAIProvider` inside `provider.ts`.
3. Keep `ProjectAnalysis` output contract unchanged.

No UI changes are required if the output contract remains stable.

## Vercel Environment Setup

Use these commands in the project root:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add NEXT_PUBLIC_SITE_URL production
```

Repeat for `preview` and `development` if needed:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL preview
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY preview
vercel env add SUPABASE_SERVICE_ROLE_KEY preview
vercel env add NEXT_PUBLIC_SITE_URL preview
```

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL development
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY development
vercel env add SUPABASE_SERVICE_ROLE_KEY development
vercel env add NEXT_PUBLIC_SITE_URL development
```

## Operational Verification Checklist

- `npm run build` passes locally.
- `vercel env ls production` shows all required variables.
- Supabase URL points to the intended project.
- Auth pages (`/login`, `/register`, `/forgot-password`) load without runtime errors.
- Protected routes redirect correctly when signed out.
- After sign-in, middleware allows access to protected routes.

## Notes

- Authentication infrastructure is implemented and wired to Supabase.
- Full auth operation requires valid Supabase credentials in env variables.
