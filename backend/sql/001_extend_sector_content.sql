-- 001_extend_sector_content.sql
-- Purpose: Add normalized sector content tables (metrics, timelines, entity profiles)
--          and remove duplicate indexes on sectors.slug and glossary_terms.slug
--          where UNIQUE constraints already maintain btree indexes.
-- Compatibility: PostgreSQL 14+ (also compatible with SQLite 3.35+ except DROP INDEX IF EXISTS syntax differences).

-- 1. Drop redundant indexes (UNIQUE constraints uq_sectors_slug / uq_glossary_terms_slug remain intact)
DROP INDEX IF EXISTS ix_sectors_slug;
DROP INDEX IF EXISTS ix_glossary_terms_slug;

-- 2. Auditable sector metrics (live / official_historical / curated / illustrative)
CREATE TABLE IF NOT EXISTS sector_metrics (
    id SERIAL PRIMARY KEY,
    sector_slug VARCHAR(100) NOT NULL,
    metric_group VARCHAR(80) NOT NULL,
    metric_key VARCHAR(100) NOT NULL,
    label VARCHAR(200) NOT NULL,
    value_numeric VARCHAR(64),
    unit VARCHAR(64) NOT NULL DEFAULT '',
    reporting_period VARCHAR(64) NOT NULL,
    data_classification VARCHAR(32) NOT NULL DEFAULT 'official_historical',
    source_label VARCHAR(240) NOT NULL DEFAULT '',
    source_url VARCHAR(500) NOT NULL DEFAULT '',
    verified_date DATE,
    note TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_sector_metric_period UNIQUE (sector_slug, metric_key, reporting_period)
);

CREATE INDEX IF NOT EXISTS ix_sector_metrics_sector_group
    ON sector_metrics (sector_slug, metric_group);

-- 3. Sector policy, corporate, and macro timeline events
CREATE TABLE IF NOT EXISTS sector_timeline_events (
    id SERIAL PRIMARY KEY,
    sector_slug VARCHAR(100) NOT NULL,
    event_date_label VARCHAR(64) NOT NULL,
    category VARCHAR(48) NOT NULL DEFAULT 'Policy',
    title VARCHAR(240) NOT NULL,
    summary TEXT NOT NULL,
    affected_segments VARCHAR(300) NOT NULL DEFAULT '',
    source_label VARCHAR(240) NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_sector_timeline_sector_slug
    ON sector_timeline_events (sector_slug);

-- 4. Structured sector entity / company profiles (e.g., 9 Indian banks, OEMs, utilities)
CREATE TABLE IF NOT EXISTS sector_entity_profiles (
    id SERIAL PRIMARY KEY,
    sector_slug VARCHAR(100) NOT NULL,
    entity_slug VARCHAR(100) NOT NULL,
    name VARCHAR(200) NOT NULL,
    ticker VARCHAR(40) NOT NULL DEFAULT '',
    category VARCHAR(80) NOT NULL DEFAULT '',
    reporting_period VARCHAR(64) NOT NULL DEFAULT '',
    reporting_basis VARCHAR(80) NOT NULL DEFAULT 'Standalone',
    source_label VARCHAR(240) NOT NULL DEFAULT '',
    verified_date DATE,
    profile_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_sector_entity_slug UNIQUE (sector_slug, entity_slug)
);

CREATE INDEX IF NOT EXISTS ix_sector_entities_sector_category
    ON sector_entity_profiles (sector_slug, category);
