# Backend SQL Scripts

Reviewed, idempotent SQL scripts for BizSamjho's normalized sector content schema.

## Execution Order

1. `001_extend_sector_content.sql` — Drops redundant `ix_sectors_slug` / `ix_glossary_terms_slug` indexes (already enforced by `UNIQUE` constraints) and creates:
   - `sector_metrics` (with `data_classification`: `live | official_historical | curated | illustrative`)
   - `sector_timeline_events`
   - `sector_entity_profiles`
2. `002_seed_banking_content.sql` — Idempotent `ON CONFLICT DO UPDATE` seed for verified Banking & Finance RBI Dec 2026 policy rates, Mar 2026 FSR KPIs, and 9 FY26 listed bank profiles.
3. `003_add_sector_segments.sql` — Creates the normalized `sector_segments` table (with rollback `003_add_sector_segments_rollback.sql`). Used by the Pharmaceuticals sector (and future sectors) for value-chain stages, business segments, shock chains, global markets, regulations, metric guides, and sources.

## Rollback

Execute `001_extend_sector_content_rollback.sql` to drop the three added tables cleanly.

## Compatibility Notes

- Forward script targets **PostgreSQL 14+** (`JSONB`, `SERIAL`).
- SQLAlchemy ORM models in `backend/app/db/models.py` use portable `JSON` and `Integer` so local SQLite development and `pytest` stay compatible.
