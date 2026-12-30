-- Idempotent DDL for normalized Business Fundamentals learning tables.
-- Safe to run on PostgreSQL / SQLite dev setups alongside 001..003.

CREATE TABLE IF NOT EXISTS learning_modules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    track_slug VARCHAR(80) NOT NULL DEFAULT 'business-fundamentals',
    slug VARCHAR(80) NOT NULL,
    title VARCHAR(160) NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_learning_module_track_slug UNIQUE (track_slug, slug)
);

CREATE INDEX IF NOT EXISTS ix_learning_modules_track
    ON learning_modules (track_slug, sort_order);

CREATE TABLE IF NOT EXISTS learning_topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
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
    how_it_works JSON NOT NULL DEFAULT '[]',
    business_impact JSON NOT NULL DEFAULT '[]',
    example_payload JSON NOT NULL DEFAULT '{}',
    key_terms JSON NOT NULL DEFAULT '[]',
    visual_config JSON NOT NULL DEFAULT '{}',
    sources JSON NOT NULL DEFAULT '[]',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_learning_topics_slug UNIQUE (slug)
);

CREATE INDEX IF NOT EXISTS ix_learning_topics_module_order
    ON learning_topics (module_id, sort_order);
