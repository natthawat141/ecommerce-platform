-- =============================================================================
-- VMI Wellness — Reporting Database Read-Only postgres_fdw Setup (Template)
-- Replace <PASSWORD_FDW_READER> with the vmi_fdw_reader password.
-- =============================================================================

\connect reporting_db

CREATE EXTENSION IF NOT EXISTS postgres_fdw;

CREATE SERVER IF NOT EXISTS cms_srv
  FOREIGN DATA WRAPPER postgres_fdw
  OPTIONS (host '127.0.0.1', port '5432', dbname 'cms_db');

CREATE SERVER IF NOT EXISTS commerce_srv
  FOREIGN DATA WRAPPER postgres_fdw
  OPTIONS (host '127.0.0.1', port '5432', dbname 'commerce_db');

ALTER SERVER cms_srv OWNER TO vmi_reporter;
ALTER SERVER commerce_srv OWNER TO vmi_reporter;

CREATE SCHEMA IF NOT EXISTS cms_ro AUTHORIZATION vmi_reporter;
CREATE SCHEMA IF NOT EXISTS commerce_ro AUTHORIZATION vmi_reporter;

CREATE USER MAPPING IF NOT EXISTS FOR vmi_reporter
  SERVER cms_srv
  OPTIONS (user 'vmi_fdw_reader', password '<PASSWORD_FDW_READER>');

CREATE USER MAPPING IF NOT EXISTS FOR vmi_reporter
  SERVER commerce_srv
  OPTIONS (user 'vmi_fdw_reader', password '<PASSWORD_FDW_READER>');

-- After Payload / Commerce migrations run, import foreign tables as vmi_reporter:
-- IMPORT FOREIGN SCHEMA public FROM SERVER cms_srv INTO cms_ro;
-- IMPORT FOREIGN SCHEMA public FROM SERVER commerce_srv INTO commerce_ro;
