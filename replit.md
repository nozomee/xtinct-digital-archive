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

### Before AI (`artifacts/before-ai`)
- **Type**: React + Vite web app
- **Preview path**: `/`
- **Purpose**: A cinematic digital museum preserving the pre-AI internet
- **Sections**: Hero, Timeline, Hall of Fame, Comparison, Quiz, Community Archive, Footer
- **Key dependencies**: framer-motion, gsap, three, @react-three/fiber, @react-three/drei, lenis
- **Design**: Dark mode forced, glassmorphism, neon glow, Space Grotesk + Space Mono fonts
- **No backend** — purely frontend, no API calls needed

### API Server (`artifacts/api-server`)
- **Type**: Express 5 API
- **Preview path**: `/api`
- **Purpose**: Shared backend (currently only health check endpoint)
