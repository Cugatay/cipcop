# AGENTS Guide for `app-v2`

This file is the operating manual for coding agents working in this repository.
It captures build/lint/typecheck/test commands and the local coding conventions inferred from the codebase.

## 1) Project Snapshot

- Stack: Next.js 15 (App Router), React 19, TypeScript (strict), tRPC v11, Prisma, Tailwind CSS v4.
- Package manager: `pnpm` (see `packageManager` in `package.json`).
- Runtime: Node.js (ESM project, `"type": "module"`).
- Database: SQLite via Prisma (`prisma/schema.prisma`, generated client in `generated/prisma`).
- API style: tRPC routers and procedures under `src/server/api`.

## 2) Install and Environment

- Install deps: `pnpm install`
- Required env vars are validated in `src/env.js`:
  - `DATABASE_URL`
  - `ST_IDENTIFIER`
  - `ST_PASSWORD`
  - `NODE_ENV` (`development | test | production`, defaults to `development`)
- Env validation runs through `src/env.js` import in `next.config.js`.
- To bypass validation for builds/dev (only when intentional): set `SKIP_ENV_VALIDATION=1`.

## 3) Build / Dev / Run Commands

- Dev server: `pnpm dev`
- Production build: `pnpm build`
- Start built app: `pnpm start`
- Build + start in one step: `pnpm preview`

## 4) Lint / Format / Typecheck Commands

- Lint: `pnpm lint`
- Lint with autofix: `pnpm lint:fix`
- Typecheck: `pnpm typecheck`
- Combined gate (lint + types): `pnpm check`
- Prettier check: `pnpm format:check`
- Prettier write: `pnpm format:write`

## 5) Test Commands (Current State)

- There is currently no test runner configured in root scripts (`test` script is absent).
- No Jest/Vitest/Playwright config files were found in this repository.
- Therefore:
  - Full test suite command: **not configured yet**.
  - Single test command: **not configured yet**.

If tests are introduced, prefer adding scripts like:

- `"test": "vitest run"`
- `"test:watch": "vitest"`
- `"test:one": "vitest run"` and invoke as `pnpm test:one path/to/file.test.ts`

## 6) Useful Single-Target Commands Today

Even without a test runner, you can run checks on specific targets:

- Lint one file: `pnpm exec next lint --file src/app/page.tsx`
- Typecheck whole project only: `pnpm typecheck` (TypeScript is project-wide)
- Format one file: `pnpm exec prettier --write src/app/page.tsx`
- Check one file formatting: `pnpm exec prettier --check src/app/page.tsx`

## 7) Database / Prisma Commands

- Create/apply migration in dev: `pnpm db:generate`
- Deploy migrations: `pnpm db:migrate`
- Push schema without migration: `pnpm db:push`
- Open Prisma Studio: `pnpm db:studio`
- Prisma client is generated to `generated/prisma`.
- `postinstall` runs `prisma generate`; do not manually edit generated Prisma client files.

## 8) Source Layout Conventions

- `src/app`: Next.js App Router pages/layouts and route handlers.
- `src/app/api/trpc/[trpc]/route.ts`: tRPC HTTP adapter endpoint.
- `src/server/api/trpc.ts`: tRPC initialization, middleware, procedure builders.
- `src/server/api/root.ts`: root router composition and caller export.
- `src/server/db.ts`: Prisma client singleton for server usage.
- `src/trpc/*`: React Query + tRPC client/server hydration helpers.
- `src/env.js`: runtime env schema/validation.

## 9) Code Style and Formatting Rules

- Formatting is governed by Prettier (`prettier.config.js`) with `prettier-plugin-tailwindcss`.
- Let Prettier own spacing, line wrapping, trailing commas, and quote style.
- Tailwind classes are auto-sorted by plugin; keep class lists readable and let formatter reorder.
- Run `pnpm format:write` after larger edits.
- Keep files ASCII unless file already requires non-ASCII symbols.

## 10) TypeScript Rules

- Strict mode is enabled (`strict: true`).
- `noUncheckedIndexedAccess: true` is enabled; handle possible `undefined` when indexing.
- `verbatimModuleSyntax: true` is enabled; use explicit type-only imports where appropriate.
- Prefer precise return/input types when they add clarity; rely on inference when obvious.
- Avoid `any`; prefer `unknown` + narrowing or validated schemas (Zod/tRPC inputs).
- Keep path aliases via `@/*` for code under `src`.

## 11) Import Conventions

- Order imports in groups:
  1. Framework/external packages
  2. Internal aliased imports (`@/...`)
  3. Relative imports (`./...`)
- Keep a blank line between groups.
- Prefer `import { type X }` for type-only named imports (enforced as warning).
- Avoid deep relative paths when `@/` alias is available.

## 12) Naming Conventions

- React components: `PascalCase` (e.g., `TRPCReactProvider`, `LatestPost`).
- Functions/variables: `camelCase`.
- Constants: `UPPER_SNAKE_CASE` only when truly constant across runtime.
- Prisma models: `PascalCase` singular (`User`, `Satellite`, `CollisionGroup`).
- Route segment folders follow Next.js conventions (`[trpc]`, `api`, etc.).
- File naming in `app` may be framework-driven (`page.tsx`, `layout.tsx`, `route.ts`).

## 13) ESLint Rules to Respect

Based on `eslint.config.js`:

- Base extends: `next/core-web-vitals`.
- TS configs: `recommended`, `recommendedTypeChecked`, `stylisticTypeChecked`.
- `@typescript-eslint/consistent-type-imports`: warn, prefer type imports.
- `@typescript-eslint/no-unused-vars`: warn; unused params should be prefixed with `_`.
- `@typescript-eslint/no-misused-promises`: error, with relaxed JSX attribute void-return checks.
- `@typescript-eslint/require-await`: off (but still avoid unnecessary `async`).
- Unused ESLint disable comments are reported.

## 14) Error Handling and Validation Patterns

- Validate env through Zod schema in `src/env.js`; do not read unknown env vars directly.
- Use tRPC error formatting (`ZodError` flattening) for typed client-side validation feedback.
- In route handlers, prefer explicit error logging in development and controlled messages in production.
- Do not swallow errors silently; either rethrow, return typed error payloads, or log with context.
- For async flows, handle promise rejection paths explicitly.

## 15) tRPC / React Query Patterns

- Add new backend procedures through router composition in `src/server/api/root.ts`.
- Build procedures from `publicProcedure` unless auth middleware is introduced.
- Use server-side caller/hydration helpers from `src/trpc/server.ts` for RSC data flows.
- Use `api.*` hooks in client components (`"use client"` where required).
- Invalidate affected query caches in mutation success handlers.

## 16) Next.js App Router Patterns

- Default to Server Components; only mark files `"use client"` when client hooks/state are needed.
- Keep route handlers thin; delegate logic to server modules when possible.
- Use `server-only` imports for server-exclusive modules.
- Preserve metadata in `layout.tsx` and avoid breaking root provider composition.

## 17) Agent Execution Checklist

- Before finalizing: run `pnpm check` and `pnpm format:check` when feasible.
- For schema changes: run the appropriate Prisma command and verify generated client compatibility.
- Do not edit generated outputs directly (`generated/prisma`, build artifacts).
- Prefer focused, minimal diffs; avoid opportunistic refactors.
- Update docs/scripts if adding a test framework or new required command.

## 18) Cursor / Copilot Rule Files

- `.cursorrules`: not found.
- `.cursor/rules/`: not found.
- `.github/copilot-instructions.md`: not found.
- If these files are added later, this AGENTS guide should be updated to mirror their constraints.

## 19) Definition of Done for Agent Changes

- Code compiles and typechecks (`pnpm typecheck`).
- Lint passes (`pnpm lint`).
- Formatting passes (`pnpm format:check`).
- Behavior is consistent with existing tRPC/Next/Prisma patterns.
- Any new operational command is documented in this file.
