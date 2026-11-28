-- =============================================================================
-- VMI Wellness — PostgreSQL Database & Ownership Bootstrap (Template)
-- Replace <PASSWORD_*> placeholders before executing in a clean psql session.
-- =============================================================================

CREATE ROLE vmi_cms WITH LOGIN PASSWORD '<PASSWORD_CMS>';
CREATE ROLE vmi_commerce WITH LOGIN PASSWORD '<PASSWORD_COMMERCE>';
CREATE ROLE vmi_reporter WITH LOGIN PASSWORD '<PASSWORD_REPORTER>';
CREATE ROLE vmi_fdw_reader WITH LOGIN PASSWORD '<PASSWORD_FDW_READER>';

CREATE DATABASE cms_db OWNER vmi_cms;
CREATE DATABASE commerce_db OWNER vmi_commerce;
CREATE DATABASE reporting_db OWNER vmi_reporter;

\connect cms_db
GRANT CONNECT ON DATABASE cms_db TO vmi_fdw_reader;
GRANT USAGE ON SCHEMA public TO vmi_fdw_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO vmi_fdw_reader;
ALTER DEFAULT PRIVILEGES FOR ROLE vmi_cms IN SCHEMA public
  GRANT SELECT ON TABLES TO vmi_fdw_reader;

\connect commerce_db
GRANT CONNECT ON DATABASE commerce_db TO vmi_fdw_reader;
GRANT USAGE ON SCHEMA public TO vmi_fdw_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO vmi_fdw_reader;
ALTER DEFAULT PRIVILEGES FOR ROLE vmi_commerce IN SCHEMA public
  GRANT SELECT ON TABLES TO vmi_fdw_reader;
