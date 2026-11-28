# VMI — Technology Stack & Engineering Standards

เอกสารนี้สรุปมาตรฐานวิศวกรรมของแพลตฟอร์ม **VMI Wellness** ตามแนวทาง **Semi-custom Composable Commerce**

## 1. Technology Stack Summary

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend Storefront | Next.js App Router + React 19 + TypeScript Strict | Storefront (`EN \| TH`), Member Portal (`/account`), Checkout |
| UI Components & Primitives | shadcn/ui + Radix UI + Lucide React | Accessible primitives, zero custom UI duplication |
| Styling & Motion | Tailwind CSS + `@vmi/design-tokens` + GSAP | Longines-inspired navy/white/grey editorial system & scroll choreography |
| Web Backend & Website Admin | Payload CMS 3.x (`apps/cms`, `:3002/admin`) | Bilingual editorial stories, lounges, journal articles, site settings |
| Commerce Backend & Admin | Medusa v2 (`apps/commerce`, `:9000/app`) & Vendure 3.8.2 (`:3000/dashboard`) | SKU catalog, THB pricing, inventory, cart, checkout, customers, orders |
| Database & Cache | PostgreSQL 16 (`cms_db`, `commerce_db`, `reporting_db` via `postgres_fdw`) + Redis | Logical DB separation with read-only cross-DB reporting |
| Payment Integration | `@vmi/bank-integration` (PromptPay EMVCo + HMAC-SHA256) | Server-generated QR payloads + idempotent bank callback settlement |
| Monorepo & Tooling | pnpm workspaces + Vitest + ESLint + TypeScript | Shared contracts (`@vmi/contracts`), typed clients, automated checks |

## 2. Core Engineering Rules

1. **Single Source of Truth per Domain**
   - `cms_db` owns narrative/editorial data (`product-stories`, `lounges`, `articles`, `site-settings`).
   - `commerce_db` owns transactional commerce data (`product`, `product_variant`, `customer`, `order`).
   - Join occurs in `reporting_db` via read-only `postgres_fdw` (`public.v_product_catalog_enriched`) or at the BFF composition layer.
2. **BFF Proxy & Input Validation**
   - Browsers talk only to Next.js Route Handlers (`/api/*`) and never store commerce auth tokens in `localStorage` (`HttpOnly` cookie `vmi_auth_token` only).
   - Every `/api/*` request validates input with Zod (`@vmi/contracts`, `BankWebhookSchema`).
3. **Composable Runtime Separation**
   - Source code lives in the monorepo (`apps/web`, `apps/commerce`, `apps/cms`, `packages/*`). Heavy runtime services (PostgreSQL, Redis, Medusa v2, Payload CMS 3.x) run separately from the storefront workspace.
4. **Verification Gates**
   - Every change to `apps/web` or shared packages must pass `typecheck`, `lint`, `test` (Vitest), and `build`.
