# MUSEBOX AI

AI multi-model creation platform — image & video generation through one unified workspace.

> Status: Phase 1 (foundation). Name is provisional. Overseas-first; mainland China compliance deferred.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS + shadcn/ui (planned)
- next-intl — zh-CN / en (planned)
- Supabase (PostgreSQL, Auth, Storage) (planned)
- AI providers via a unified adapter layer: fal.ai, Replicate, OpenAI, Google AI (planned)
- Deploy: Vercel + Cloudflare

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Run production build |
| `pnpm lint` | ESLint |

## Rules

- API keys live only in server-side environment variables. Never commit `.env*` (except `.env.example`).
- Credits are controlled server-side with a full transaction ledger.
- Mock generation and real provider calls must be clearly separated.
- See `docs/TASKS.md` for current phase and progress. Project master document is maintained by the project owner.
