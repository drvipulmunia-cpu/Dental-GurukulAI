# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM (not used in Phase 1)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### DentalGurukul AI (`artifacts/dentalgurukul`)
Gen Z-focused AI-powered dental learning platform for BDS students, interns, and NEET MDS aspirants.

**Phase 1 feature set:**
- Mock auth (localStorage, no real backend)
- 3 subjects: Dental Anatomy, Histology, Oral Pathology
- Pages: Landing, Login, Signup, Onboarding, Home, Subjects, Topic (3-panel), Quiz (MCQ), Flashcards, Tests, AI Tutor (chat), Progress Dashboard
- Shared user state via React Context (`src/context/UserContext.tsx`)
- Progress/XP/streak tracking in localStorage via `src/hooks/useProgress.ts`
- Static dental content in `src/data/subjects.ts`
- Color palette: blue-700 primary, green progress, violet AI features, amber tests/high-yield

**AI Tutor:**
- Backed by API server at `artifacts/api-server`
- Route: POST /api/ai/ask
- Uses OpenAI via Replit AI Integration (env: AI_INTEGRATIONS_OPENAI_BASE_URL, AI_INTEGRATIONS_OPENAI_API_KEY)
- 6 modes: simple, standard, exam, viva, mnemonic, revision, clinical, compare

### API Server (`artifacts/api-server`)
Express 5 API server. Runs on PORT env var (default 8080).
- AI routes: `src/routes/ai.ts`
- Uses `@workspace/integrations-openai-ai-server` for OpenAI client

## Architecture Notes

- User state is a React Context (`UserProvider`) wrapping the app — do NOT use the old `hooks/useUser.ts` directly
- All app state is localStorage for Phase 1 (no database integration yet)
- API hooks are auto-generated from `lib/api-spec/openapi.yaml` via Orval codegen
