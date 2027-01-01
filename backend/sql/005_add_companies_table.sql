-- Idempotent PostgreSQL 14+ DDL for normalized Company profiles.

CREATE TABLE IF NOT EXISTS companies (
    id VARCHAR(80) PRIMARY KEY,
    slug VARCHAR(100) NOT NULL,
    name VARCHAR(200) NOT NULL,
    ticker VARCHAR(40) NOT NULL DEFAULT '',
    exchange VARCHAR(32) NOT NULL DEFAULT 'NSE',
    tagline VARCHAR(300) NOT NULL DEFAULT '',
    summary TEXT NOT NULL DEFAULT '',
    ecosystem_role VARCHAR(160) NOT NULL DEFAULT '',
    related_sector_slug VARCHAR(100) NOT NULL DEFAULT '',
    last_reported_period VARCHAR(64) NOT NULL DEFAULT '',
    last_verified_date DATE,
    profile_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_companies_slug UNIQUE (slug)
);

CREATE INDEX IF NOT EXISTS ix_companies_related_sector_slug
    ON companies (related_sector_slug);

CREATE INDEX IF NOT EXISTS ix_companies_ticker
    ON companies (ticker);
