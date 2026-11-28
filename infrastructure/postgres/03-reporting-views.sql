-- =============================================================================
-- VMI Wellness — Cross-DB Read-Only Reporting Views (postgres_fdw)
-- Joins commerce_db (Medusa v2) + cms_db (Payload CMS 3.x) inside reporting_db
-- =============================================================================

\connect cms_db
GRANT USAGE ON SCHEMA public TO vmi_fdw_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO vmi_fdw_reader;

\connect commerce_db
GRANT USAGE ON SCHEMA public TO vmi_fdw_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO vmi_fdw_reader;

\connect reporting_db

DROP VIEW IF EXISTS public.v_product_catalog_enriched;

SET ROLE vmi_reporter;

DROP SCHEMA IF EXISTS cms_ro CASCADE;
CREATE SCHEMA cms_ro AUTHORIZATION vmi_reporter;

DROP SCHEMA IF EXISTS commerce_ro CASCADE;
CREATE SCHEMA commerce_ro AUTHORIZATION vmi_reporter;

IMPORT FOREIGN SCHEMA public
  LIMIT TO (product_stories, lounges, articles)
  FROM SERVER cms_srv
  INTO cms_ro;

IMPORT FOREIGN SCHEMA public
  LIMIT TO (product, product_variant, customer)
  FROM SERVER commerce_srv
  INTO commerce_ro;

-- Medusa's "order" table uses a custom enum (order_status_enum) in commerce_db;
-- declaring status as text in the foreign table avoids cross-DB enum type coupling.
CREATE FOREIGN TABLE commerce_ro."order" (
  id text NOT NULL,
  region_id text,
  display_id integer,
  customer_id text,
  sales_channel_id text,
  status text NOT NULL,
  is_draft_order boolean NOT NULL,
  email text,
  currency_code text NOT NULL,
  created_at timestamp with time zone NOT NULL,
  updated_at timestamp with time zone NOT NULL,
  deleted_at timestamp with time zone
) SERVER commerce_srv
OPTIONS (schema_name 'public', table_name 'order');

CREATE OR REPLACE VIEW public.v_product_catalog_enriched AS
SELECT
  p.id AS product_id,
  p.handle,
  p.title AS commerce_title,
  p.subtitle AS commerce_subtitle,
  p.status AS commerce_status,
  pv.sku AS commerce_sku,
  ps.commerce_product_sku AS cms_sku,
  ps.title_en AS story_title_en,
  ps.title_th AS story_title_th,
  ps.origin_narrative_en,
  ps.origin_narrative_th
FROM commerce_ro.product p
LEFT JOIN commerce_ro.product_variant pv
  ON pv.product_id = p.id
  AND pv.deleted_at IS NULL
INNER JOIN cms_ro.product_stories ps
  ON ps.commerce_handle = p.handle
WHERE p.deleted_at IS NULL;

GRANT SELECT ON public.v_product_catalog_enriched TO vmi_reporter;

RESET ROLE;
