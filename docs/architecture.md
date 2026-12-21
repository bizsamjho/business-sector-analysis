# Architecture Overview

BizSamjho is implemented as a modular monolith with explicit separation of concerns on both frontend and backend.

## Backend Layering

`API Router → Service Layer → Repository Layer → Data Source / Database`

- **API Layer (`app/api/routes/`)**: Validates query parameters, declares Pydantic v2 `response_model` contracts, injects services via `app/api/deps.py`, and returns consistent HTTP status codes and error envelopes.
- **Service Layer (`app/sectors/service.py`, `app/glossary/service.py`)**: Owns search, category/region filtering, sorting, pagination, and slug validation rules.
- **Repository Layer (`app/sectors/repository.py`, `app/glossary/repository.py`)**: Abstracted behind `Protocol` interfaces so `InMemorySectorRepository` (default zero-DB quickstart) and `SQLAlchemySectorRepository` (PostgreSQL/SQLite persistence) are cleanly interchangeable.
- **Cross-Cutting Core (`app/core/`)**: Pydantic Settings configuration, structured logging, request-ID middleware, security response headers, and safe exception handlers.

## Frontend Architecture

- Feature-separated modules: `types/`, `services/`, `hooks/`, `components/{layout,ui,visuals}/`, `pages/`, and `styles/`.
- Lazy-loaded routes via `React.lazy` + `Suspense` wrapped in a global `ErrorBoundary`.
- Centralized `apiClient` provides request timeouts, `AbortController` cancellation, lightweight GET caching, and typed `ApiError` handling.
- Progressive disclosure via **Beginner View / Analyst View** toggle, contextual `TermTooltip` glossary popovers, and honest visual diagrams that never invent numeric values.

## Key Design Decisions

1. **Backwards-compatible API evolution**: `GET /api/health` continues returning `{"status": "ok"}`, `GET /api/sectors` returns a list of summaries, and `GET /api/sectors/{slug}` retains all original keys while adding structured 12-section fields.
2. **No fabricated data**: Where quantitative market sizes, rankings, or company financial ratios are unavailable, sections are explicitly tagged `unavailable` and paired with guidance on which primary sources to consult.
3. **Zero-DB startup with DB readiness**: Curated modules run without PostgreSQL so onboarding stays effortless, while SQLAlchemy 2.x ORM models and repository tests validate future database persistence.
