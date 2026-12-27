-- 001_extend_sector_content_rollback.sql
-- Purpose: Safely roll back 001_extend_sector_content.sql.
-- WARNING: Drops normalized sector content tables if populated.

DROP TABLE IF EXISTS sector_entity_profiles;
DROP TABLE IF EXISTS sector_timeline_events;
DROP TABLE IF EXISTS sector_metrics;

-- Optional: recreate legacy indexes only if required by older tooling
-- CREATE INDEX IF NOT EXISTS ix_sectors_slug ON sectors (slug);
-- CREATE INDEX IF NOT EXISTS ix_glossary_terms_slug ON glossary_terms (slug);
