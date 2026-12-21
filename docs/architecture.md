# Architecture Overview

BizSamjho is implemented as a modular monolith with explicit separation of concerns on both frontend and backend.

## Backend Layering

`API Router → Service Layer → Repository Layer → Data Source / Database`

- **API Layer (`app/api/routes/`)**: Validates query parameters, declares Pydantic v2 `response_model` contracts, injects services via `app/api/deps.py`, and returns consistent HTTP status codes and error envelopes.
  - `GET /api/health` / `/api/health/ready`
  - `GET /api/sectors` / `/api/sectors/catalog` / `/api/sectors/{slug}` / `/api/sectors/{slug}/relationships`
  - `GET /api/companies` (filterable by `?sector=`) / `/api/companies/{slug}`
  - `GET /api/glossary` / `/api/glossary/{slug}`
- **Service Layer (`app/sectors/service.py`, `app/companies/service.py`, `app/glossary/service.py`)**: Owns search, `macro_sector`/category/region filtering, sorting, pagination, relationship lookup, and slug validation rules.
- **Repository Layer (`app/*/repository.py`)**: Abstracted behind `Protocol` interfaces so in-memory repositories (default zero-DB quickstart) and `SQLAlchemySectorRepository` (PostgreSQL/SQLite persistence) are cleanly interchangeable.
- **Cross-Cutting Core (`app/core/`)**: Pydantic Settings configuration, structured logging, request-ID middleware, security response headers, and safe exception handlers.

## Canonical Industry & Relationship Model

To prevent duplicate industry pages and confused taxonomies:

1. **One canonical identity per industry**: Every industry has one unique `id`, `slug`, `canonical_macro_sector`, and authoritative research profile.
2. **Explicit relationships (`IndustryRelationship`)**: Cross-sector links are stored separately from the canonical home, with explicit `relationship_type` values:
   - `official_classification` (e.g., NSE/AMFI, MHI, NIC-2008, GICS market reporting taxonomy)
   - `value_chain` (upstream/downstream industry dependencies)
   - `end_user` (sectors that purchase the industry's output)
   - `adjacent_sector` / `company_ecosystem`
3. **Companies linked via slugs**: Companies maintain their own canonical route (`/companies/{slug}`) and declare `related_sector_slug`, while sectors declare `related_company_slugs`. Companies are never misclassified as pure-play manufacturers if their business spans EPC, services, or multiple verticals.
4. **Configurable analytical modules (`enabled_modules`)**: Each industry chooses which explorer stages to display (e.g. `understand`, `hierarchy`, `segments`, `how-it-works`, `business`, `opportunities`) so future industries like Banking, Pharma, or Software only expose relevant modules.

## Frontend Architecture

- Feature-separated modules: `types/`, `services/`, `hooks/`, `components/{layout,ui,explorer,visuals,companies}/`, `pages/`, and `styles/`.
- Compact 5-item primary navigation: **Home · Industries · Companies · Glossary · Methodology** plus global `Ctrl+K` search across industries, companies, and glossary terms.
- Lazy-loaded routes via `React.lazy` + `Suspense` wrapped in a global `ErrorBoundary`.
- **Visual Registry (`components/explorer/visualRegistry.tsx`)**: Bespoke industry diagrams are registered by `visual_key` rather than hardcoding `sector.slug` checks inside generic components.
- **Dynamic Company Links**: `OverviewTab` fetches linked companies directly from `GET /api/companies?sector={slug}`.
- Centralized `apiClient` provides request timeouts, `AbortController` cancellation, lightweight GET caching, and typed `ApiError` handling.

## How to Add a New Industry

1. Add a curated data module under `backend/app/sectors/data/<industry_slug>.py` with unique `id`, `slug`, `canonical_macro_sector`, `functional_route`, `primary_buyers`, `related_industries`, and `enabled_modules`.
2. Register the module in `backend/app/sectors/data/__init__.py`.
3. *(Optional)* If the industry has a custom interactive diagram, add a React component under `frontend/src/components/visuals/` and register its `visual_key` in `frontend/src/components/explorer/visualRegistry.tsx`.
4. Run `ruff`, `pytest`, `npm run typecheck`, `npm test`, and `npm run build`.

## How to Add a New Company Case Study

1. Add a structured data module under `backend/app/companies/data/<company_slug>.py` following `CompanyProfile` in `backend/app/companies/schemas.py`.
2. Register it in `backend/app/companies/data/__init__.py`.
3. Add its slug to `related_company_slugs` in the corresponding sector data module.
4. No new frontend page or route is required — `/companies` and `/companies/:slug` automatically serve it.

## Key Design Decisions

1. **Backwards-compatible API evolution**: `GET /api/health` returns `{"status": "ok"}`, `GET /api/sectors` returns a list of summaries, and all new taxonomy/relationship fields are strictly additive.
2. **No fabricated data**: Where quantitative market sizes, rankings, or dates are unavailable, sections are explicitly tagged `unavailable` and paired with guidance on which primary sources to consult.
3. **Zero-DB startup with DB readiness**: Curated modules run without PostgreSQL so onboarding stays effortless, while SQLAlchemy 2.x ORM models and repository tests validate database persistence.
