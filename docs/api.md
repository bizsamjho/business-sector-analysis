# API Reference

Interactive OpenAPI docs: `http://localhost:8000/docs` (ReDoc: `http://localhost:8000/redoc`).

## Health

- `GET /api/health` — Returns `{ "status": "ok" }` (backwards-compatible liveness check).
- `GET /api/health/ready` — Returns version, environment, storage backend, database connectivity status, and loaded item counts.

## Sectors

- `GET /api/sectors` — Returns `list[SectorSummary]` (excludes full `analysis` payload).
  - Query params: `q`, `category`, `region`, `sort` (`featured`, `name`, `-name`, `reviewed_at`, `-reviewed_at`, `reading_time`, `-reading_time`), `offset` (`>= 0`), `limit` (`1..100`).
- `GET /api/sectors/catalog` — Returns paginated envelope `{ items, total, offset, limit, has_more, categories, regions, upcoming_sectors, insights }`.
- `GET /api/sectors/{slug}` — Returns full `SectorDetail` with backwards-compatible fields plus structured 12-section analysis, claim labels, value chain, demand/supply factors, cost structure, financial metrics guide, data availability table, and dated primary sources.
  - Invalid slug format returns `400` (`invalid_input`).
  - Unknown slug returns `404` (`not_found`).

## Glossary

- `GET /api/glossary` — Returns `{ items, total, categories }`.
  - Query params: `q`, `category`, `sector`.
- `GET /api/glossary/{slug}` — Returns a single `GlossaryTerm` with `simple_explanation`, `detailed_definition`, `why_it_matters`, `example`, and optional `formula`. Missing slug returns `404`.

## Error Format

All errors return a consistent JSON structure:

```json
{
  "detail": "Sector not found",
  "error": {
    "code": "not_found",
    "message": "Sector not found"
  },
  "request_id": "a1b2c3d4e5f6"
}
```

Validation errors (`422`) additionally include an `errors` array listing offending fields and messages.
