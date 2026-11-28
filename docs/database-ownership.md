# VMI Wellness — Database Ownership & Reporting Architecture

เอกสารนี้กำหนดขอบเขตความรับผิดชอบของฐานข้อมูลใน PostgreSQL Instance เดียวตามมาตรฐาน **VMI Technology Stack & Engineering Standards (Section 3)**

---

## 1. Logical Databases & Ownership

| Database | Owner Role | เจ้าของระบบ | ข้อมูลที่รับผิดชอบ (Single Source of Truth) |
|---|---|---|---|
| `cms_db` | `vmi_cms` | Payload CMS / Next.js Web Backend | Pages, Articles, Product Stories, Lounges, Media metadata, SEO |
| `commerce_db` | `vmi_commerce` | Medusa v2 / Vendure | Product/SKU, ราคา, สต็อก, Customer, Order, Payment, Fulfillment |
| `reporting_db` | `vmi_reporter` | Reporting & Analytics Layer | Foreign Tables (`cms_ro`, `commerce_ro`) + Read-only SQL Views |

---

## 2. Read-Only Cross-DB Boundary (`postgres_fdw`)

`reporting_db` เชื่อมต่อเข้าไปอ่านข้อมูลของ `cms_db` และ `commerce_db` ผ่าน `postgres_fdw` โดยใช้บัญชี **`vmi_fdw_reader`** ซึ่งได้รับสิทธิ์เฉพาะ **`CONNECT` + `USAGE` + `SELECT`** เท่านั้น:

```
cms_db (vmi_cms)        ──[SELECT only via vmi_fdw_reader]──▶ reporting_db.cms_ro
commerce_db (vmi_commerce) ──[SELECT only via vmi_fdw_reader]──▶ reporting_db.commerce_ro
```

### กฎเหล็ก (Non-Negotiable)
1. **ห้ามเขียนข้าม Database โดยตรง**: ห้าม Commerce แก้ตารางใน `cms_db` และห้าม Payload CMS แก้ตารางใน `commerce_db` — หากต้องอัปเดตข้อมูลให้เรียก API หรือ Workflow ของระบบเจ้าของข้อมูลเท่านั้น
2. **Reporting Layer อ่านได้อย่างเดียว**: บัญชี `vmi_reporter` / `vmi_fdw_reader` ไม่สามารถ `INSERT`, `UPDATE`, `DELETE` หรือ `DDL` ข้ามไปยัง `cms_db` และ `commerce_db`
3. **Sync Foreign Tables หลังทำ Migration**:
   ```sql
   -- รันใน reporting_db ด้วยสิทธิ์ vmi_reporter หลัง Payload/Commerce migrate ตารางใหม่
   IMPORT FOREIGN SCHEMA public FROM SERVER cms_srv INTO cms_ro;
   IMPORT FOREIGN SCHEMA public FROM SERVER commerce_srv INTO commerce_ro;
   ```

---

## 3. Bootstrap SQL Templates

- [01-init-databases.sql](../infrastructure/postgres/01-init-databases.sql) — สร้าง roles, databases และ `ALTER DEFAULT PRIVILEGES` แบบ read-only
- [02-reporting-fdw.sql](../infrastructure/postgres/02-reporting-fdw.sql) — ติดตั้ง `postgres_fdw`, foreign servers (`cms_srv`, `commerce_srv`), schemas และ user mappings
- [03-reporting-views.sql](../infrastructure/postgres/03-reporting-views.sql) — Import foreign tables (`cms_ro`, `commerce_ro`) และสร้าง read-only view `public.v_product_catalog_enriched` เชื่อม Medusa `product` กับ Payload `product_stories`
