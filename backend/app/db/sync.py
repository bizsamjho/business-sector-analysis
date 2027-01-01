"""Idempotent, versioned database seed synchronization across all BizSamjho domains."""

from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.companies.data import COMPANIES
from app.companies.schemas import CompanyProfile
from app.db.models import CompanyRecord, GlossaryTermRecord, SectorRecord, SectorSourceRecord
from app.glossary.data import GLOSSARY_TERMS
from app.glossary.schemas import GlossaryTerm
from app.learning.seed import sync_learning_seed
from app.pharmaceuticals.seed import seed_pharmaceuticals_if_empty
from app.sectors.data import SECTORS, UPCOMING_SECTORS
from app.sectors.schemas import SectorDetail


def _parse_iso_date(value: date | str | None) -> date | None:
    if value is None:
        return None
    if isinstance(value, date):
        return value
    return date.fromisoformat(str(value))


def sync_sectors_seed(db: Session) -> int:
    """Upsert curated sectors and upcoming sector placeholders idempotently."""
    count = 0
    for raw in SECTORS:
        detail = SectorDetail.model_validate(raw)
        record = db.scalars(select(SectorRecord).where(SectorRecord.slug == detail.slug)).first()
        analysis_dict = detail.analysis.model_dump(mode="json")
        sources_raw = analysis_dict.pop("sources", [])

        if record is None:
            record = SectorRecord(
                id=detail.id,
                slug=detail.slug,
                name=detail.name,
                tagline=detail.tagline,
                summary=detail.summary,
                category=detail.category,
                region=detail.region,
                status=detail.status,
                reading_time_minutes=detail.reading_time_minutes,
                last_reviewed_date=detail.last_reviewed_date,
                research_type=detail.research_type,
                tags=list(detail.tags),
                highlights=list(detail.highlights),
                analysis_payload=analysis_dict,
            )
            db.add(record)
            db.flush()
        else:
            record.name = detail.name
            record.tagline = detail.tagline
            record.summary = detail.summary
            record.category = detail.category
            record.region = detail.region
            record.status = detail.status
            record.reading_time_minutes = detail.reading_time_minutes
            record.last_reviewed_date = detail.last_reviewed_date
            record.research_type = detail.research_type
            record.tags = list(detail.tags)
            record.highlights = list(detail.highlights)
            record.analysis_payload = analysis_dict

        # Replace sources cleanly to keep provenance synchronized without duplicates
        record.sources.clear()
        for src in sources_raw:
            record.sources.append(
                SectorSourceRecord(
                    title=str(src["title"]),
                    url=str(src["url"]),
                    organization=str(src.get("organization", "")),
                    source_type=str(src.get("source_type", "government")),
                    note=str(src.get("note", "")),
                    verified_date=_parse_iso_date(src.get("verified_date")),
                )
            )
        count += 1

    for up in UPCOMING_SECTORS:
        slug = str(up["id"])
        existing = db.scalars(select(SectorRecord).where(SectorRecord.slug == slug)).first()
        if existing is None:
            db.add(
                SectorRecord(
                    id=slug,
                    slug=slug,
                    name=str(up["name"]),
                    tagline="",
                    summary=str(up["summary"]),
                    category=str(up["category"]),
                    region=str(up["region"]),
                    status="planned",
                )
            )
    db.commit()
    return count


def sync_glossary_seed(db: Session) -> int:
    """Upsert canonical glossary terms idempotently."""
    count = 0
    for raw in GLOSSARY_TERMS:
        term = GlossaryTerm.model_validate(raw)
        record = db.scalars(
            select(GlossaryTermRecord).where(GlossaryTermRecord.slug == term.slug)
        ).first()
        if record is None:
            db.add(
                GlossaryTermRecord(
                    id=term.id,
                    slug=term.slug,
                    term=term.term,
                    short_label=term.short_label,
                    category=term.category,
                    simple_explanation=term.simple_explanation,
                    detailed_definition=term.detailed_definition,
                    why_it_matters=term.why_it_matters,
                    example=term.example,
                    formula=term.formula,
                    related_sectors=list(term.related_sectors),
                )
            )
        else:
            record.term = term.term
            record.short_label = term.short_label
            record.category = term.category
            record.simple_explanation = term.simple_explanation
            record.detailed_definition = term.detailed_definition
            record.why_it_matters = term.why_it_matters
            record.example = term.example
            record.formula = term.formula
            record.related_sectors = list(term.related_sectors)
        count += 1
    db.commit()
    return count


def sync_companies_seed(db: Session) -> int:
    """Upsert canonical company profiles idempotently."""
    count = 0
    for raw in COMPANIES:
        profile = CompanyProfile.model_validate(raw)
        identity_keys = {
            "id",
            "slug",
            "name",
            "ticker",
            "exchange",
            "tagline",
            "summary",
            "ecosystem_role",
            "related_sector_slug",
            "last_reported_period",
            "last_verified_date",
        }
        payload = {
            k: v for k, v in profile.model_dump(mode="json").items() if k not in identity_keys
        }
        record = db.scalars(select(CompanyRecord).where(CompanyRecord.slug == profile.slug)).first()
        if record is None:
            db.add(
                CompanyRecord(
                    id=profile.id,
                    slug=profile.slug,
                    name=profile.name,
                    ticker=profile.ticker,
                    exchange=profile.exchange,
                    tagline=profile.tagline,
                    summary=profile.summary,
                    ecosystem_role=profile.ecosystem_role,
                    related_sector_slug=profile.related_sector_slug,
                    last_reported_period=profile.last_reported_period,
                    last_verified_date=profile.last_verified_date,
                    profile_payload=payload,
                )
            )
        else:
            record.name = profile.name
            record.ticker = profile.ticker
            record.exchange = profile.exchange
            record.tagline = profile.tagline
            record.summary = profile.summary
            record.ecosystem_role = profile.ecosystem_role
            record.related_sector_slug = profile.related_sector_slug
            record.last_reported_period = profile.last_reported_period
            record.last_verified_date = profile.last_verified_date
            record.profile_payload = payload
        count += 1
    db.commit()
    return count


def sync_all_seeds(db: Session) -> dict[str, int]:
    """Synchronize all curated backend datasets idempotently into the configured database."""
    sectors_count = sync_sectors_seed(db)
    glossary_count = sync_glossary_seed(db)
    companies_count = sync_companies_seed(db)
    seed_pharmaceuticals_if_empty(db)
    sync_learning_seed(db)
    return {
        "sectors": sectors_count,
        "glossary_terms": glossary_count,
        "companies": companies_count,
    }
