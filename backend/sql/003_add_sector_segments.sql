-- 003_add_sector_segments.sql
-- Purpose: Add normalized sector_segments table to store value-chain stages, business segments,
--          regulations, global markets, risks, shock chains, metric guides & source catalogs
--          without cramming an entire sector into one giant JSON blob.
-- Compatibility: PostgreSQL 14+ (ORM uses portable JSON for SQLite dev/test compatibility).

CREATE TABLE IF NOT EXISTS sector_segments (
    id SERIAL PRIMARY KEY,
    sector_slug VARCHAR(100) NOT NULL,
    segment_type VARCHAR(48) NOT NULL,
    item_key VARCHAR(100) NOT NULL,
    title VARCHAR(220) NOT NULL,
    subtitle VARCHAR(260) NOT NULL DEFAULT '',
    summary TEXT NOT NULL,
    source_label VARCHAR(240) NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    details_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_sector_segment_key UNIQUE (sector_slug, segment_type, item_key)
);

CREATE INDEX IF NOT EXISTS ix_sector_segments_sector_type
    ON sector_segments (sector_slug, segment_type);
