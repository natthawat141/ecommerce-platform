# VMI — Engineering Standards & AI Agent Rules

## 1. Monorepo Map (`vmi-platform/`)
- `apps/web` — Next.js App Router storefront (`EN | TH`) + BFF API routes (`/api/auth/*`, `/api/checkout`, `/api/payments/*`)
- `apps/cms` — Payload CMS 3.x (`:3002/admin`, `:3002/api`)
- `apps/commerce` — Medusa v2.23.1 backend (`:9000/app`, `:9000/store/*`)
- `packages/design-tokens` — Deep Midnight Navy (`#00283C`), Crisp White (`#FFFFFF`), Light Studio Grey (`#F2F2F2`, `#F7F7F7`), `0px` sharp framing
- `packages/contracts` — Shared TypeScript interfaces & Zod v4 schemas
- `packages/commerce-client` — Dual-engine commerce adapter (`COMMERCE_ENGINE=vendure | medusa`)
- `packages/bank-integration` — EMVCo PromptPay QR generator (CRC16-CCITT), HMAC-SHA256 webhook signing/verification, and idempotent settlement ledger
- `infrastructure/postgres/` — PostgreSQL database/FDW SQL setup (`cms_db`, `commerce_db`, `reporting_db`)

## 2. Frontend Rules (`apps/web`)
- Use Next.js App Router with React 19 and strict TypeScript (`strict: true`).
- Prefer Server Components; add `'use client'` only for interactive state, browser APIs, or GSAP animations.
- Reuse shadcn/ui primitives (`Button`, `Sheet`, `Dialog`, `Accordion`, `Tabs`, `Select`, `ToggleGroup`, `RadioGroup`, `Checkbox`, `Badge`, `sonner`) — never duplicate UI primitives.
- Use `@vmi/design-tokens` and `globals.css` CSS variables rather than arbitrary color values.
- Wrap GSAP animations with `gsap.matchMedia()` for `prefers-reduced-motion` safety.
- Support full bilingual parity (`en` / `th`) across navigation, product catalog, auth portal, cart, and checkout.

## 3. Backend, Database Ownership & Security Boundaries
- **Payload CMS (`cms_db`, role `vmi_cms`)** owns website editorial stories, `product-stories` (linked by `commerceHandle` + `commerceProductSku`), `lounges`, `articles`, `media`, and `site-settings` — NEVER store commerce pricing, inventory, or orders in `cms_db`.
- **Commerce Engine (`commerce_db`, role `vmi_commerce` / Vendure SQLite dev)** owns products, SKUs, THB pricing (> ฿3,000 THB), inventory, customers, carts, and orders.
- **Reporting Layer (`reporting_db`, role `vmi_reporter`)** reads across `cms_db` and `commerce_db` solely via read-only `postgres_fdw` (`vmi_fdw_reader`) and SQL views (`public.v_product_catalog_enriched`).
- Validate every external API payload with Zod at `/api/*`.
- Never trust client-supplied payment confirmation status; verify bank callbacks using HMAC-SHA256 (`timingSafeEqual`) and idempotency keys (`idempotencyKey`).
- Never use `dbConnectionOptions.synchronize: true` or destructive schema sync in production; use migrations (`medusa db:migrate`, Payload migrations).

## 4. Infrastructure & Workspace Safety
- Exclude heavy runtime apps (`!apps/commerce`, `!apps/cms`) in `pnpm-workspace.yaml` so Mac local storefront builds stay lightweight.

## 5. Code Quality & Verification Gates
- Keep TypeScript strict (`strict: true`); avoid `any`, `@ts-ignore`, and dead code.
- Maintain unit tests for contracts, Zod schemas, catalog invariants (> ฿3,000 THB), EN/TH parity, and bank webhook idempotency/HMAC verification.
- Run `pnpm --filter @vmi/web typecheck && pnpm --filter @vmi/web lint && pnpm --filter @vmi/web test && pnpm --filter @vmi/web build` before completing changes.
