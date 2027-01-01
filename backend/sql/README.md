# Backend SQL Scripts

Reviewed, idempotent **PostgreSQL 14+** DDL and seed scripts for BizSamjho's normalized database schema.

## Execution Order

1. `001_extend_sector_content.sql` — Drops redundant `ix_sectors_slug` / `ix_glossary_terms_slug` indexes (already enforced by `UNIQUE` constraints) and creates:
   - `sector_metrics` (with `data_classification`: `live | official_historical | curated | illustrative`)
   - `sector_timeline_events`
   - `sector_entity_profiles`
2. `002_seed_banking_content.sql` — Idempotent `ON CONFLICT DO UPDATE` seed for verified Banking & Finance metrics, RBI policy context, and listed bank profiles.
3. `003_add_sector_segments.sql` — Creates normalized `sector_segments` (used by Pharmaceuticals and future sectors).
4. `004_add_learning_tables.sql` — Creates normalized `learning_modules` and `learning_topics` (`SERIAL PRIMARY KEY`, `JSONB`, `TIMESTAMPTZ`).
5. `005_add_companies_table.sql` — Creates normalized `companies` table backing `SQLAlchemyCompanyRepository`.

*(Base tables `sectors`, `sector_sources`, and `glossary_terms` are created via `Base.metadata.create_all(engine)` or your deployment bootstrap before running `001`–`005`.)*

## Rollback Order

Run rollback scripts in reverse order:
1. `005_add_companies_table_rollback.sql`
2. `004_add_learning_tables_rollback.sql`
3. `003_add_sector_segments_rollback.sql`
4. `001_extend_sector_content_rollback.sql`

## Compatibility Notes

- Forward SQL scripts target **PostgreSQL 14+** (`SERIAL`, `JSONB`, `TIMESTAMPTZ`) and are validated automatically in CI against a live PostgreSQL 16 container.
- SQLAlchemy ORM models in `backend/app/db/models.py` use portable `JSON` and `Integer` so local SQLite development and `pytest` stay compatible.
- Synchronize curated seed records safely & idempotently via `app.db.sync.sync_all_seeds(session)`.
