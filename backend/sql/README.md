# Backend SQL Scripts

Reviewed, idempotent SQL scripts for BizSamjho's normalized sector content schema.

## Execution Order

1. `001_extend_sector_content.sql` — Drops redundant `ix_sectors_slug` / `ix_glossary_terms_slug` indexes (already enforced by `UNIQUE` constraints) and creates:
   - `sector_metrics` (with `data_classification`: `live | official_historical | curated | illustrative`)
   - `sector_timeline_events`
   - `sector_entity_profiles`

## Rollback

Execute `001_extend_sector_content_rollback.sql` to drop the three added tables cleanly.

## Compatibility Notes

- Forward script targets **PostgreSQL 14+** (`JSONB`, `SERIAL`).
- SQLAlchemy ORM models in `backend/app/db/models.py` use portable `JSON` and `Integer` so local SQLite development and `pytest` stay compatible.
