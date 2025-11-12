## LeafBox Technologies · Christmas Platform

Holiday-ready marketing experience site powered by **Next.js 14.2.13**, React, Tailwind, shadcn/ui, and Framer Motion. The experience meets the IA requirements (Home, Solutions, Industries, Case Studies, About, Careers, Contact) with bilingual Thai-first copy, seasonal theming, analytics instrumentation, and performance/SEO guardrails for deployment on Vercel or Cloudflare.

### Quick Start

```bash
pnpm install
pnpm dev             # runs next dev -p ${DEV_PORT:-3000}
```

Visit `http://localhost:3000` (or your `DEV_PORT`). The seasonal theme will auto-switch to the Christmas palette for 01 Dec – 07 Jan (Asia/Bangkok) and can be toggled manually.

### Docker Dev Environment

```bash
cp .env.example .env
docker compose up --build
```

The container runs `pnpm install && pnpm dev` with hot reload on `${DEV_PORT:-3000}` and caches the pnpm store volume for faster restarts.

### Testing & Quality Gates

```bash
pnpm lint           # ESLint + Next rules
pnpm typecheck      # tsc
pnpm test           # Vitest unit tests
pnpm test:visual    # Playwright visual regression (hero baseline)
pnpm ci             # Runs lint, typecheck, unit + visual tests
```

CI is configured via `.github/workflows/ci.yml` and installs browsers automatically before running the visual suite.

### Key Architecture Notes

- **Seasonal theme system**: `SeasonalThemeProvider` auto-enables the Christmas theme on the Bangkok window and persists manual overrides. Styles respond via `data-theme` on `<html>` and respect `prefers-reduced-motion`.
- **Bilingual UX**: All copy comes from `src/content/site.ts` as Thai primary / English secondary strings rendered through `LocalizedText`, with a visitor toggle to switch the dominant language or hide the secondary subtitle.
- **Reusable components**: Hero, FeatureGrid, Testimonial, Timeline, Pricing, Careers, Contact, Campaign CTA, Cookie Consent, and Footer components live under `src/components`. Each section uses shadcn/ui primitives and Framer Motion with graceful degradation when reduced motion is requested.
- **Analytics & observability**: `AnalyticsProvider` tracks CTA clicks, theme toggles, and contact submissions to `window.leafboxAnalytics` (ready for hooking into your analytics/CDP). Cookie consent messaging is available in both languages.
- **Performance & SEO**: Next.js handles route prefetching, critical CSS inlining, and font subsetting. Lighthouse targets and vitals budgets are surfaced in the Hero telemetry block. Metadata + OpenGraph cards are defined in `src/app/layout.tsx`, and security headers (HSTS, H2/H3 ready) live in `next.config.mjs`.
- **Footer credit**: Every page footer displays `Developed from Model Solstice-GPT v3` with the optional hyperlink, satisfying the compliance requirement.

### Environment Variables

See `.env.example` for the base keys:

- `DEV_PORT` – overrides the dev server port (default `3000`).
- `NEXT_PUBLIC_SITE_URL` – canonical production URL (`https://leafbox.tech`).
- `NEXT_PUBLIC_ANALYTICS_WRITE_KEY` – placeholder for instrumentation adapters.

### Deployment

1. `pnpm build` to trigger `next build` (generates standalone output for Vercel/Cloudflare).
2. Configure your platform to enforce HTTPS + HSTS and enable CDN caching / image optimization.
3. Configure ISR/SSG as needed; all sections render statically and hydrate client controls.

### Notes & Next Steps

- Because this environment is read-only/offline, dependencies were not installed and automated tests were not executed here. Run `pnpm install`, then `pnpm lint && pnpm typecheck && pnpm test && pnpm test:visual` locally or in CI to validate before deployment.
- If you need additional Christmas iconography or industries, extend `src/content/site.ts`—all sections consume the structured data automatically.
