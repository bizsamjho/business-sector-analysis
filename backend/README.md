# BizSamjho Backend API

FastAPI modular monolith serving curated sector research and plain-language financial glossary endpoints.

## Module Layout

```text
app/
  main.py                  # App factory, CORS, request-ID middleware, exception handlers
  core/
    config.py              # Pydantic Settings (.env, CORS parsing, storage mode)
    logging.py             # Text (dev) / structured JSON (prod) logging
    exceptions.py          # Domain exceptions and safe HTTP error responses
  db/
    base.py                # SQLAlchemy 2.x DeclarativeBase & TimestampMixin
    models.py              # SectorRecord, SectorSourceRecord, GlossaryTermRecord
    session.py             # Engine/session factory & connectivity check
  api/
    deps.py                # Dependency injection providers
    routes/
      health.py            # /api/health & /api/health/ready
      sectors.py           # /api/sectors, /api/sectors/catalog, /api/sectors/{slug}
      glossary.py          # /api/glossary & /api/glossary/{slug}
  sectors/
    schemas.py             # Pydantic v2 request/response models
    repository.py          # SectorRepository protocol + InMemory & SQLAlchemy implementations
    service.py             # Search, filter, sort, pagination, slug validation
    data/
      __init__.py          # Sector & upcoming roadmap registry
      indian_transformer.py# 12-section qualitative field guide
  glossary/
    schemas.py
    data.py
    repository.py
    service.py
```

## Commands

```bash
uv sync
uv run uvicorn app.main:app --reload
uv run ruff check .
uv run ruff format .
uv run pytest
```

## Environment Variables

See `../.env.example`:
- `ENVIRONMENT` (`development`, `staging`, `production`, `test`)
- `LOG_LEVEL` (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`)
- `STORAGE_BACKEND` (`memory` default, or `database`)
- `DATABASE_URL` (PostgreSQL SQLAlchemy connection URI)
- `CORS_ORIGINS` (comma-separated string or JSON list)
