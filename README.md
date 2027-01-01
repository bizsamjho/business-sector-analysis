# BizSamjho

> **Understand Businesses. Beyond the Numbers.**

BizSamjho is a business intelligence and educational platform designed to help both beginners and experienced analysts understand how businesses and industries operate — without sacrificing analytical depth or fabricating unverified numbers.

## Guiding Principle

> *"Make business easy to understand, without compromising the depth of analysis."*

- **Beginners, students & general readers** get plain-language explanations, animated visual journeys, interactive business simulations, and contextual glossary definitions for terms like `EBITDA`, `ROCE`, `Working Capital`, `Operating Margin`, `Debt-to-Equity`, and `Free Cash Flow`.
- **Investors, analysts & researchers** get value-chain drivers, contract-risk notes, verified FY25–FY26 disclosures separated from illustrative models (`Actual Reported` / `Illustrative` / `Estimated`), and transparent source attribution.

## Architecture

BizSamjho is structured as a clean modular monolith:

```text
React + TypeScript (Vite)
  └── Centralized API client (timeout, abort, caching)
        └── FastAPI API Routers (/api/health, /api/sectors, /api/companies, /api/glossary, /api/learning)
              └── Service Layer (search, filter, sort, pagination, validation)
                    └── Repository Layer (In-Memory curated provider | SQLAlchemy 2.x across all domains)
                          └── Curated Seed Modules / PostgreSQL 16 (001..005 SQL + sync_all_seeds)
```

Adding a new sector guide requires creating one data module under `backend/app/sectors/data/` and registering it in `app/sectors/data/__init__.py` — no router or UI code changes required.

## Repository Structure

- `frontend/` — React 19, Vite 6, strict TypeScript, token-based design system, Vitest + Testing Library.
- `backend/` — FastAPI, Pydantic v2, SQLAlchemy 2.x, `pydantic-settings`, Ruff, Pytest.
- `docs/` — Architecture, API, database, and development documentation.
- `.github/workflows/ci.yml` — Automated backend and frontend CI checks.
- `docker-compose.yml` — Local PostgreSQL 16 database service.

## Quick Start

Prerequisites: Python 3.12+, [uv](https://docs.astral.sh/uv/), Node.js 20+, npm, and (optionally) Docker Compose.

The default `STORAGE_BACKEND=memory` mode runs immediately with zero database setup.

1. **Backend** (from `backend/`):
   ```bash
   uv sync
   uv run uvicorn app.main:app --reload
   ```
   OpenAPI docs: `http://localhost:8000/docs`

2. **Frontend** (from `frontend/`):
   ```bash
   npm install
   npm run dev
   ```
   Web app: `http://localhost:5173`

3. **Optional PostgreSQL**:
   ```bash
   cp .env.example .env
   docker compose up -d db
   ```
   See `backend/sql/README.md` for forward (`001`–`005`) and rollback SQL scripts, and use `app.db.sync.sync_all_seeds(session)` for idempotent curated-data synchronization. In `ENVIRONMENT=production`, `STORAGE_BACKEND=database` and non-default `DATABASE_URL` credentials are enforced; database outages return HTTP `503` instead of silently falling back to in-memory seed data.

## Quality Checks

Backend (`backend/`):
```bash
uv run ruff check .
uv run ruff format --check .
uv run pytest
```

Frontend (`frontend/`):
```bash
npm run typecheck
npm test
npm run build
```

## Contributing & Research Integrity

- Never fabricate market sizes, growth rates, rankings, or financial ratios.
- Label claims clearly (`fact`, `interpretation`, `assumption`, `unavailable`).
- Always cite dated primary sources for factual claims and specify period, currency, units, and Standalone vs. Consolidated basis when adding company financials.
- Never commit secrets or `.env` files.
