"""Data-quality and provenance validation across curated BizSamjho datasets."""

from app.companies.data import COMPANIES
from app.glossary.data import GLOSSARY_TERMS
from app.learning.seed import MODULES_DATA
from app.pharmaceuticals.seed import build_pharmaceuticals_snapshot
from app.sectors.data import SECTORS

VALID_CLASSIFICATIONS = {
    "actual",
    "estimated",
    "illustrative",
    "official_historical",
    "live",
    "curated",
    "verified_fact",
    "calculated",
    "analyst_interpretation",
    "forecast",
    "unavailable",
}


def _is_valid_url_or_path(url: str) -> bool:
    return url.startswith(("https://", "http://", "/"))


def validate_all_curated_data() -> list[str]:
    """Return a list of data-quality errors (empty list means all checks passed)."""
    errors: list[str] = []

    # 1. Sectors uniqueness & source links
    sector_slugs: set[str] = set()
    for sector in SECTORS:
        slug = str(sector["slug"])
        if slug in sector_slugs:
            errors.append(f"Duplicate sector slug: {slug}")
        sector_slugs.add(slug)
        analysis = sector.get("analysis", {})
        sources = analysis.get("sources", []) if isinstance(analysis, dict) else []
        for src in sources:
            if not _is_valid_url_or_path(str(src.get("url", ""))):
                errors.append(f"Invalid source URL in sector {slug}: {src.get('url')}")

    # 2. Companies uniqueness
    company_slugs: set[str] = set()
    for comp in COMPANIES:
        slug = str(comp["slug"])
        if slug in company_slugs:
            errors.append(f"Duplicate company slug: {slug}")
        company_slugs.add(slug)

    # 3. Glossary uniqueness & required explanations
    glossary_slugs: set[str] = set()
    for term in GLOSSARY_TERMS:
        slug = str(term["slug"])
        if slug in glossary_slugs:
            errors.append(f"Duplicate glossary slug: {slug}")
        glossary_slugs.add(slug)
        if not str(term.get("simple_explanation", "")).strip():
            errors.append(f"Missing simple_explanation for glossary term: {slug}")

    # 4. Learning modules & topics provenance + content integrity
    topic_slugs: set[str] = set()
    for mod in MODULES_DATA:
        for topic in mod["topics"]:  # type: ignore[union-attr]
            slug = str(topic["slug"])
            if slug in topic_slugs:
                errors.append(f"Duplicate learning topic slug: {slug}")
            topic_slugs.add(slug)
            ex = dict(topic.get("example_payload") or {})
            cls = str(ex.get("classification", ""))
            if cls and cls not in VALID_CLASSIFICATIONS:
                errors.append(f"Invalid classification '{cls}' in learning topic: {slug}")
            for sr in topic.get("sources", []):
                if not _is_valid_url_or_path(str(sr.get("url", ""))):
                    errors.append(f"Invalid source URL in learning topic {slug}: {sr.get('url')}")

    # 5. Pharmaceuticals snapshot uniqueness & provenance
    pharma = build_pharmaceuticals_snapshot()
    seg_keys: set[tuple[str, str]] = set()
    for seg in pharma["segments"]:
        key = (str(seg["segment_type"]), str(seg["item_key"]))
        if key in seg_keys:
            errors.append(f"Duplicate pharma segment key: {key}")
        seg_keys.add(key)

    return errors
