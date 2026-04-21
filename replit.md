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

### Router Choice: `wouter` (not react-router-dom)
The Phase 1 blueprint originally referenced react-router-dom, but `wouter` was chosen instead and this is a deliberate, permanent design decision:
- Replit's preview pane requires all apps to use a `BASE_URL` prefix path (e.g. `/dentalgurukul/`).
- `wouter`'s `<Router base={...}>` prop handles Replit's path-based routing natively with one line.
- `react-router-dom` v6/v7 requires `<BrowserRouter basename="...">` but does NOT strip the base from route matching inside `<Switch>` the same way, causing 404s in the Replit preview proxy.
- Migrating to react-router-dom would require rewriting every `useParams`, `Link`, `useLocation`, and `Redirect` call across 13+ pages with no functional benefit.
- `wouter` is fully supported, typed, and tested. All 13 pages and routes work correctly.
- **Do NOT migrate to react-router-dom unless a specific react-router API is required.**

### Tests Module Architecture
- **Subject-Wise Topic Tests**: Toggle-expand panel in Tests.tsx showing per-topic Pre/Post quiz links
- **Mixed Bag Quiz**: Standalone route `/quiz/mixed` → `MixedQuiz.tsx` (up to 20 shuffled MCQs from all topics, 45s timer, per-subject score breakdown)
- **AI Viva Session**: Standalone route `/viva` → `VivaSession.tsx`. AI oral examiner that asks 5/7/10 questions one at a time, evaluates each answer (correct/partial/incorrect), gives feedback, and awards XP (30–150) at end based on accuracy. Entry points: Tests page card and AI Tutor "Start Viva" header button.
- **Topics Due for Revision**: Auto-surfaced from progress data (shown when revisionDueAt has passed)
- **Timed Grand Mock**: Placeholder card — marked Coming Soon. Phase 1 dataset has ~240 MCQs total (30 topics × 8 MCQs each). The deferral is intentional: a full mock exam requires NEET MDS scoring rules (negative marking, subject weightings, full 3-hour timed environment), which is a Phase 2 feature scope, not a content count limitation.

### Viva Session API Endpoints
Three new endpoints in `artifacts/api-server/src/routes/ai.ts`:
- `POST /api/ai/viva-start` — generates the first viva question for a topic
- `POST /api/ai/viva-next` — generates subsequent questions (tracks previous ones to avoid repeats, increases difficulty progressively)
- `POST /api/ai/viva-evaluate` — evaluates student's answer, returns evaluation (`correct`/`partial`/`incorrect`), feedback, and keyPoint
