# VMI — Role-Based Access Control (RBAC) & Permissions Matrix

## 1. Application & Admin Roles

| Domain | Role | Capabilities | Enforcement Location |
|---|---|---|---|
| **Storefront (`apps/web`)** | Guest | Browse catalog, filter collections, add to cart, checkout | Public storefront routes |
| **Storefront (`apps/web`)** | Authenticated Customer | Manage profile, saved addresses (`TH/SG/CH/JP/GB`), view order history, checkout prefill | `HttpOnly` `vmi_auth_token` via `/api/auth/*` + Commerce Engine |
| **Website CMS (`apps/cms`)** | `super_admin` | Full CRUD on `users`, `media`, `product-stories`, `lounges`, `articles`, `site-settings` | Payload Collection/Global `access` functions ([Users.ts](../apps/cms/src/collections/Users.ts)) |
| **Website CMS (`apps/cms`)** | `website_admin` | Create/update/delete editorial collections & update `site-settings`; cannot create/delete `users` | Payload server-side `access` checks |
| **Website CMS (`apps/cms`)** | `content_editor` | Create/update `product-stories`, `lounges`, `articles`; cannot delete records or edit `site-settings` or `users` | Payload server-side `access` checks |
| **Commerce Admin (`apps/commerce`)** | Commerce Super Admin | Manage products, variants, THB pricing, inventory, regions, sales channels, orders, API keys | Medusa v2 RBAC & Admin JWT |
| **Commerce Admin (`backend/`)** | Vendure SuperAdmin | Manage Vendure catalog, orders, customers, promotions, settings | Vendure Admin GraphQL RBAC |

## 2. Database Role Separation (`PostgreSQL 16`)

| PostgreSQL Role | Database | Allowed Operations |
|---|---|---|
| `vmi_cms` | `cms_db` | Owner (DDL + Read/Write on CMS tables only) |
| `vmi_commerce` | `commerce_db` | Owner (DDL + Read/Write on Commerce tables only) |
| `vmi_fdw_reader` | `cms_db`, `commerce_db` | `CONNECT`, `USAGE`, `SELECT` ONLY (used by `postgres_fdw` mappings) |
| `vmi_reporter` | `reporting_db` | Owner of `reporting_db`; reads `cms_ro` & `commerce_ro` foreign schemas and `v_product_catalog_enriched` (writes to `cms_db`/`commerce_db` denied by PostgreSQL) |
