# Luxury E-Commerce Platform

Full-stack bilingual (`EN | TH`) luxury wellness beverage e-commerce monorepo built with **Next.js 16 + React 19**, **Medusa v2**, and **Payload CMS 3**.

## Workspace Structure

- `apps/web` — Next.js App Router storefront (`EN | TH`) with BFF API routes (`/api/auth/*`, `/api/checkout`, `/api/payments/*`)
- `apps/commerce` — Medusa v2 headless commerce backend (`THB` currency, product catalog, orders, regions)
- `apps/cms` — Payload CMS 3.x editorial backend (`product-stories`, `lounges`, `articles`, `media`, `site-settings`)
- [`admin-prototype`](admin-prototype/) — Thai staff workspace prototype for commerce, editorial tasks, and customer care, with an example API contract.
- `packages/design-tokens` — Shared brand tokens (`#00283C` navy, `#FFFFFF`, `#F2F2F2`, `0px` architectural framing)
- `packages/contracts` — Shared TypeScript interfaces & Zod v4 validation schemas
- `packages/commerce-client` — Dual-engine commerce adapter (`COMMERCE_ENGINE=vendure | medusa`)
- `packages/bank-integration` — EMVCo PromptPay QR generator (CRC16-CCITT), HMAC-SHA256 webhook verification, and idempotent settlement ledger
- `infrastructure/postgres` — PostgreSQL database ownership & read-only `postgres_fdw` reporting views

## Local Setup

1. Install workspace dependencies:
   ```bash
   pnpm install
   ```
2. Configure environment variables locally in each app's `.env` / `.env.local` (all `.env*` files are gitignored):
   - **Storefront (`apps/web/.env.local`)**: `COMMERCE_ENGINE`, `MEDUSA_BACKEND_URL` (or `VENDURE_SHOP_API_URL`), `MEDUSA_PUBLISHABLE_KEY`, `PAYLOAD_CMS_URL`, `BANK_WEBHOOK_SECRET`
   - **Commerce (`apps/commerce/.env`)**: `DATABASE_URL`, `REDIS_URL`, `STORE_CORS`, `ADMIN_CORS`, `AUTH_CORS`, `JWT_SECRET`, `COOKIE_SECRET`, optional `MEDUSA_PUBLIC_URL`, `STOREFRONT_PUBLIC_URL`
   - **CMS (`apps/cms/.env`)**: `PAYLOAD_DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, optional `PAYLOAD_ALLOWED_ORIGINS`, `PAYLOAD_CSRF_ORIGINS`, `PAYLOAD_COOKIE_SECURE`, plus `PAYLOAD_ADMIN_EMAIL` & `PAYLOAD_ADMIN_PASSWORD` when running `seed`
3. Start the storefront in development:
   ```bash
   pnpm dev
   ```

## Verification

```bash
pnpm --filter @vmi/web typecheck
pnpm --filter @vmi/web lint
pnpm --filter @vmi/web test
pnpm --filter @vmi/web build
```

## Documentation

- [Architecture](./docs/architecture.md)
- [Authentication](./docs/authentication.md)
- [Engineering Standards](./docs/engineering-standards.md)
- [Commerce Evaluation](./docs/commerce-evaluation.md)
- [Payment Flow](./docs/payment-flow.md)
- [Database Ownership](./docs/database-ownership.md)
