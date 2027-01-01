-- Idempotent PostgreSQL 14+ DDL for normalized Business Fundamentals learning tables.
-- Matches 001..003 conventions (SERIAL PRIMARY KEY, JSONB, explicit unique & index names).

CREATE TABLE IF NOT EXISTS learning_modules (
    id SERIAL PRIMARY KEY,
    track_slug VARCHAR(80) NOT NULL DEFAULT 'business-fundamentals',
    slug VARCHAR(80) NOT NULL,
    title VARCHAR(160) NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_learning_module_track_slug UNIQUE (track_slug, slug)
);

CREATE INDEX IF NOT EXISTS ix_learning_modules_track
    ON learning_modules (track_slug, sort_order);

CREATE TABLE IF NOT EXISTS learning_topics (
    id SERIAL PRIMARY KEY,
    module_id INTEGER NOT NULL REFERENCES learning_modules (id) ON DELETE CASCADE,
    slug VARCHAR(100) NOT NULL,
    lesson_number VARCHAR(8) NOT NULL,
    title VARCHAR(220) NOT NULL,
    short_title VARCHAR(100) NOT NULL,
    summary TEXT NOT NULL,
    reading_minutes INTEGER NOT NULL DEFAULT 4,
    layout_variant VARCHAR(48) NOT NULL DEFAULT 'stage',
    visual_key VARCHAR(80) NOT NULL,
    what_is_it TEXT NOT NULL,
    why_it_matters TEXT NOT NULL,
    how_it_works JSONB NOT NULL DEFAULT '[]'::jsonb,
    business_impact JSONB NOT NULL DEFAULT '[]'::jsonb,
    example_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    key_terms JSONB NOT NULL DEFAULT '[]'::jsonb,
    visual_config JSONB NOT NULL DEFAULT '{}'::jsonb,
    sources JSONB NOT NULL DEFAULT '[]'::jsonb,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_learning_topics_slug UNIQUE (slug)
);

CREATE INDEX IF NOT EXISTS ix_learning_topics_module_order
    ON learning_topics (module_id, sort_order);
