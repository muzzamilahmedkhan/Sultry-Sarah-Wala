# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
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

### sssc-app (React + Vite) — `/sssc-app/`
Sultry Sarah's Social Club — luxury member dashboard pages redesigned from scratch.
- **Design**: Dark `#0D0A07` bg, gold `#C9A84C` accents, cream `#F0E6D3` text, Framer Motion animations
- **Fonts**: Playfair Display (headings), Cormorant SC (labels), Montserrat (body)
- **Pages**: Members Directory, Browse Events, Messages, Achievements, Settings
- **Source**: `artifacts/sssc-app/src/pages/`

### api-server — `/api/`
Backend Express 5 server. Currently minimal (health check only).
