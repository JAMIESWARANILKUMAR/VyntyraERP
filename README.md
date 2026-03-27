# Vyntyra ERP

Ultra-premium educational ERP monorepo scaffold using Next.js 15, NestJS, Prisma, PostgreSQL, and Supabase-ready integrations.

## Stack

- Frontend: Next.js 15 App Router, TypeScript strict, Tailwind CSS, Radix primitives, shadcn-ready structure, Framer Motion, CMDK
- Backend: NestJS with modular hexagonal-inspired structure
- Data: PostgreSQL via Prisma
- Auth + Realtime: Supabase client stubs
- Tooling: pnpm workspaces + Turbo

## Workspace Structure

- apps/web: Quiet-luxury mission control UI
- apps/api: ERP service modules (dashboard, academic CBCS, student vault, search)
- packages/shared: Shared types and design tokens
- prisma: Schema for students, courses, and fee ledger

## API Capabilities

- Supabase JWT auth guard enforced globally (Bearer token)
- RBAC overlay with route-level decorators:
	- `@Roles("admin" | "faculty" | "student")`
	- `@Policies("dashboard:read" | "academic:validate" | "student-vault:read" | "search:global")`
- Policy behavior:
	- `student-vault:read` permits admin/faculty for any student and students for self only (`/student-vault/:id`)
- Prisma-backed repositories for dashboard analytics, student vault, and search
- CBCS rule engine endpoints:
	- POST /api/academic/cbcs/graph/validate
	- POST /api/academic/cbcs/matrix/evaluate
	- POST /api/academic/cbcs/validate (legacy credit check)

## Frontend Modules

- Mission Control dashboard
- Admissions Atelier
- Fee Treasury
- Faculty Atelier
- Reports Gallery
- Student Vault profile route at /student-vault/[id]

## Getting Started

1. Copy env template:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
pnpm install
```

3. Generate Prisma client:

```bash
pnpm --filter api prisma generate
```

4. Run all apps:

```bash
pnpm dev
```

## Scripts

- pnpm dev
- pnpm build
- pnpm lint
- pnpm test

## UX Notes

- Palette: Rich Obsidian (#0A0A0B), Deep Charcoal (#161618), Muted Champagne Gold (#C5A059)
- Typography: Geist Sans for display, data layer prepared for Inter
- Motion: Staggered Framer Motion card transitions
- Perceived speed: Skeleton screens and command palette shortcuts (Ctrl/Cmd+K)
