# Database

PostgreSQL 16 is provisioned by `docker-compose.yml` for local development. Connection details are configured via `DATABASE_URL` in `.env` (see `.env.example`).

## Storage Modes

- `STORAGE_BACKEND=memory` *(default)*: Serves curated Python research modules with zero database dependency.
- `STORAGE_BACKEND=database`: Uses `SQLAlchemySectorRepository` backed by SQLAlchemy 2.x ORM models (`app/db/models.py`).

## ORM Schema (`app/db/models.py`)

- **`sectors`** (`SectorRecord`)
  - Primary key: `id` (`String(80)`)
  - Unique constraint & index: `slug` (`uq_sectors_slug`)
  - Composite index: `(category, region)` (`ix_sectors_category_region`)
  - Status index: `status` (`ix_sectors_status`)
  - UTC timestamps: `created_at`, `updated_at` (`TimestampMixin`)
  - Structured columns: `tags`, `highlights`, `analysis_payload` (`JSON`)
- **`sector_sources`** (`SectorSourceRecord`)
  - Primary key: `id` (auto-increment)
  - Foreign key: `sector_id → sectors.id` (`ON DELETE CASCADE`, indexed)
  - Fields: `title`, `url`, `organization`, `source_type`, `note`, `verified_date`
- **`glossary_terms`** (`GlossaryTermRecord`)
  - Primary key: `id` (`String(80)`)
  - Unique constraint & index: `slug` (`uq_glossary_terms_slug`)
  - Index: `category` (`ix_glossary_terms_category`)

Repository round-trip behavior is verified by `backend/tests/test_repository_sqlalchemy.py` using an isolated in-memory SQLite engine.

## Next Step Before Editable Production Persistence

Add Alembic migrations and seed scripts before enabling multi-author writes against PostgreSQL. Always store reporting period, currency, units, verification date, and Standalone vs. Consolidated basis alongside numeric company financials.
