# VMI — Luxury Wellness Storefront Architecture

## Purpose
Storefront and composable commerce architecture for **VMI Wellness** implementing the **VMI — Technology Stack & Engineering Standards** with Next.js App Router, React 19, TypeScript Strict, Tailwind CSS, shadcn/ui, GSAP ScrollTrigger, Payload CMS 3.x, Medusa v2, and Vendure 3.8.2.

## Workspace Layout
- `apps/web` — Next.js App Router storefront (`EN | ไทย`) with BFF API routes (`/api/auth/*`, `/api/checkout`, `/api/payments/promptpay`, `/api/payments/bank-webhook`).
- `apps/cms` — Payload CMS 3.x (`:3002/admin`, `:3002/api`) owning bilingual `product-stories`, `lounges`, `articles`, `media`, and `site-settings` in `cms_db`.
- `apps/commerce` — Medusa v2.23.1 (`:9000/app`, `:9000/store/*`) owning 12 VMI Wellness SKUs (> ฿3,000 THB), `Thailand` (`thb`) region, and `Bangkok Cold-Chain Vault` stock location in `commerce_db`.
- `packages/design-tokens` — Deep Midnight Navy (`#00283C`), Crisp White (`#FFFFFF`), Light Studio Grey (`#F2F2F2`, `#F7F7F7`), `0px` sharp architectural framing.
- `packages/contracts` — Shared domain interfaces and Zod v4 schemas (`CheckoutSchema`, `ConciergeBookingSchema`, `RegisterSchema`, `LoginSchema`, `UpdateProfileSchema`, `ChangePasswordSchema`, `ForgotPasswordSchema`, `ResetPasswordSchema`, `VerifyAccountSchema`, `CustomerAddressInputSchema`).
- `packages/commerce-client` — Dual-engine commerce adapter (`COMMERCE_ENGINE=vendure | medusa`) supporting Vendure (`http://localhost:3000/shop-api`) and Medusa v2 (`http://127.0.0.1:9000`).
- `packages/bank-integration` — EMVCo PromptPay QR generator (CRC16-CCITT), HMAC-SHA256 webhook signature verification (`timingSafeEqual`), and idempotent settlement ledger — see [Payment Flow](./payment-flow.md).
- `infrastructure/postgres/` — PostgreSQL `cms_db` / `commerce_db` / `reporting_db` (`postgres_fdw` + `03-reporting-views.sql`) — see [Database Ownership](./database-ownership.md).

## Key User Flows
1. **Editorial Scroll Discovery (`/`)**: Serene boutique hero, GSAP ScrollTrigger narrative reveal, staggered product shelves, and Light Studio Grey directory footer.
2. **Bilingual Switching (`🌐 EN | TH`)**: Full-width Top Curtain Language Overlay updating navigation, product titles, formulation dossiers, auth portal, cart, and checkout copy.
3. **Collection Filtering (`/collections`, `/collections/[slug]`)**: Filter by Wellness Ritual, Botanical Terroir, Stock Availability, and Price Sort (`> ฿3,000 THB` across all SKUs).
4. **Product Dossier & Format Selection (`/product/[slug]`)**: Edge-to-edge 50/50 product showcase, volume selector, formulation dossier accordion, and Add to Bag.
5. **Reserve Bag & Checkout (`/cart`, `/checkout`, `/api/checkout`, `/api/payments/*`)**: Auto-fills member details & default shipping address when signed in, validates with `CheckoutSchema`, generates signed EMVCo PromptPay QR via `/api/payments/promptpay`, and verifies settlement idempotently via `/api/payments/bank-webhook`.
6. **Real Member Registration & Customer Portal (`/account`, `/api/auth/*`)**: Real customer sign-up, sign-in, password reset, profile & saved delivery address management, and order history backed by `HttpOnly` cookies — see [Authentication Documentation](./authentication.md).
7. **Tasting Lounges & Brand Story (`/lounges`, `/story`)**: Bangkok, Singapore & Zurich lounge directory and 4°C cryo-extraction story.
