# VMI — Commerce Engine Evaluation Matrix (Vendure 3.8.2 vs Medusa v2.23.1)

เอกสารนี้สรุปผลการทดลองและเปรียบเทียบจริงระหว่าง **Vendure 3.8.2** (`backend/`, `:3000`) และ **Medusa v2.23.1** (`apps/commerce/`, `:9000` บน GCP VM) ผ่าน Adapter กลาง `@vmi/commerce-client`

## 1. Dual-Engine Switch (`@vmi/commerce-client`)

[packages/commerce-client/src/index.ts](../packages/commerce-client/src/index.ts) รองรับการสลับ engine ด้วย environment variable เดียว:
- `COMMERCE_ENGINE=vendure` (Default) → GraphQL Shop API (`VENDURE_SHOP_API_URL`, default `http://localhost:3000/shop-api`)
- `COMMERCE_ENGINE=medusa` → REST Store API (`MEDUSA_BACKEND_URL` + `x-publishable-api-key: MEDUSA_PUBLISHABLE_KEY`)

## 2. 12-Point Engineering & Commerce Checklist

| # | Evaluation Criterion | Vendure 3.8.2 (Tested) | Medusa v2.23.1 (Tested) |
|---|---|---|---|
| 1 | **API Paradigm & Typing** | GraphQL Shop & Admin API, strongly typed schema | REST `/store/*` & `/admin/*` with `@medusajs/medusa/core-flows` |
| 2 | **THB Multi-Currency & Region** | Built-in `CurrencyCode.THB`, tax-inclusive pricing in satang | Store `supported_currencies: ['thb']` + `Thailand` region (`thb`) |
| 3 | **12-SKU Luxury Catalog Seed** | Seeded (`backend/src/seed-wellness.ts`) | Seeded idempotently via `seed-vmi.ts` (`12` VMI handles > ฿3,000 THB) |
| 4 | **Customer Registration & Auth** | `registerCustomerAccount`, `login`, `vendure-auth-token` | `/auth/customer/emailpass/register` + `/store/customers` + JWT |
| 5 | **Email Verification & Reset Flow** | Built-in `EmailPlugin` + `/mailbox` dev preview | Requires notification provider module wiring |
| 6 | **Address Book (`TH/SG/CH/JP/GB`)** | `createCustomerAddress`, `deleteCustomerAddress` | `/store/customers/me/addresses` CRUD |
| 7 | **Order History & Checkout** | `activeCustomer.orders`, `addItemToOrder`, `setOrderShippingAddress` | `/store/carts`, `/store/orders`, `Thailand` region cart flow |
| 8 | **Admin UI Customization** | React/Vite Dashboard (`:3000/dashboard`) | Built-in Vite Admin (`:9000/app`) with custom route/widget slots |
| 9 | **PostgreSQL Native Compatibility** | SQLite in dev; TypeORM migrations for PostgreSQL prod | Native PostgreSQL (`commerce_db`) + `medusa db:migrate` verified on VM |
| 10 | **Redis / Worker Architecture** | Integrated worker process (`index-worker.ts`) | Redis event bus/cache wiring in `medusa-config.ts` |
| 11 | **PromptPay / Bank Payment Extension** | Custom `PaymentMethodHandler` plugin in `backend/src/plugins/` | Custom Fulfillment/Payment Module + Next.js `@vmi/bank-integration` webhook |
| 12 | **Cross-DB Reporting (`postgres_fdw`)** | Requires Postgres migration first (dev currently SQLite) | Already live in `commerce_db` and joined read-only with `cms_db` via `reporting_db` |

## 3. Current Prototype Recommendation

- **Local Development**: ใช้ **Vendure** (`COMMERCE_ENGINE=vendure`) สำหรับ customer auth lifecycle ที่มี built-in dev mailbox (`/mailbox`) และ GraphQL Shop API ที่ครบถ้วนแล้ว
- **GCP / Production PostgreSQL Architecture**: ใช้ **Medusa v2** (`commerce_db`) ร่วมกับ **Payload CMS 3.x** (`cms_db`) และ **Reporting FDW** (`reporting_db`) เพื่อความเข้ากันได้เต็มรูปแบบของ PostgreSQL schemas และ cross-DB analytics
