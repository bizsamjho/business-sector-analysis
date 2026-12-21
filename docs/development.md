# Development Standards

## Engineering Principles

- Preserve strict boundaries: UI components do not fetch directly or contain business logic; FastAPI route handlers delegate to domain services; services depend on repository contracts.
- Never rewrite working behavior unnecessarily or break existing API contracts without assessing impact.
- Use explicit Python type hints, Pydantic v2 schemas, SQLAlchemy 2.x conventions, and strict TypeScript (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`).
- Explain financial and industry terms in plain language while preserving accurate technical definitions.
- Never fabricate business or financial data; clearly label `fact`, `interpretation`, `assumption`, and `unavailable` claims.
- Handle loading, empty, error, and retry states visibly on every async view.
- Follow WCAG 2.2 AA accessibility standards (contrast, keyboard navigation, semantic landmarks, focus indicators, reduced motion).

## Local Quality Commands

Backend (`backend/`):
```bash
uv sync
uv run ruff check .
uv run ruff format .
uv run pytest
```

Frontend (`frontend/`):
```bash
npm install
npm run typecheck
npm test
npm run build
```

On Windows PowerShell where script execution policy blocks `npm`, use `npm.cmd`.

## Adding a New Sector Guide

1. Create `backend/app/sectors/data/<sector_slug>.py` matching the `SectorDetail` structure.
2. Register the dictionary in `SECTORS` inside `backend/app/sectors/data/__init__.py`.
3. Add or link relevant glossary terms in `backend/app/glossary/data.py`.
4. Run `uv run pytest` and `npm test` to validate schemas and rendering.
