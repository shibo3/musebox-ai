# TASKS — MUSEBOX AI

Updated: 2026-12-19

## Current phase

Phase 2 (studio UI, mock generation) — Phase 1 done except Vercel preview

## Decisions

- [x] Name MUSEBOX AI is provisional; check name/domain/trademark before commercial launch
- [x] Overseas-first market; mainland filing/compliance deferred (zh UI only for now)
- [x] Public GitHub repo `shibo3/musebox-ai` (portfolio value; secrets stay in env vars)
- [x] Initial budget 0; no paid AI APIs, no real payments yet

## Done

- [x] Project master V1.0
- [x] Dev environment check (Node 24, pnpm 12, Git 2.43)
- [x] GitHub repository created (public, main, README init)
- [x] Next.js + TypeScript + Tailwind + ESLint scaffold (App Router, src dir, @/* alias), lint + build pass, pushed to GitHub main
- [x] Design system basics (semantic color tokens light/dark via OS preference, Geist + CJK fallback typography, radius scale, `container-page` layout shell, `Button` primitive + `cn` helper, placeholder homepage exercising the tokens), lint + build pass
- [x] Design direction reset (2026-12-17, owner request: avoid generic "AI template" look): monochrome tokens + one signal orange, hairline borders, mono micro-labels; references fal.ai / Replicate / Linear; no gradients, glow, or emoji icons
- [x] Global navbar + footer (sticky header, mobile menu, footer columns, honest "in development" status)
- [x] Homepage (statement hero, static studio preview panel, model index table from `src/data/models.ts` with planned status, how-it-works), lint + build pass
- [x] Models page (`/models`, static catalogue cards from `src/data/models.ts`, shareable `?kind=image|video` filter, planned status shown as-is; header/footer/homepage links point to it), lint + build pass
- [x] zh-CN / en i18n routing (next-intl 4.17.4, `localePrefix: "as-needed"`: English unprefixed (`/`, `/models`) + `/zh-CN/...` (owner decision 2026-12-19), proxy redirects unprefixed paths by cookie/Accept-Language, header language switcher keeps current page, homepage + models + header/footer fully translated via `src/messages/{en,zh-CN}.json`, model notes moved to messages), lint + build pass, runtime smoke-tested

## Next

- [x] Deploy preview on Cloudflare Workers (owner decision 2026-12-20: Vercel dropped after SMS/GitHub signup failed; OpenNext adapter, git-connected builds from main, https://musebox-ai.junjiezhang388.workers.dev; Cache Components disabled — they hang in the Workers runtime)
- [x] Phase 2 start: image studio page (`/studio`, model picker, prompt, aspect/outputs/seed, mock generation with labelled placeholders, session history), lint + build pass
- [x] Generator-first homepage (2026-12-20, owner approved structure borrowed from reference site museaigen.com, all copy/models/design our own; image/video tabs, reference uploads, credits price, recent tasks/creations, gallery directions; cd8dd57, live on Cloudflare)
- [ ] Pricing + FAQ + prompts pages, nav aligned to reference structure (Models / Prompts / Pricing / FAQ)
- [ ] Phase 2: video studio UI with mock generation
- Phase 3: Supabase auth + database
- Phase 4: First real image model via provider adapter
- Phase 5: Credits ledger, orders, payments (merchant-of-record for overseas)
- Phase 6: Launch, SEO, security review

## Blockers / notes

- GitHub API cannot create repos under current authorization (403); repo was created via browser.
- Repo selected in the Muse GitHub App installation on 2026-12-17; connector pushes work.
