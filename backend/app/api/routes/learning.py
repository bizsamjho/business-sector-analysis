"""Database-backed Learning API routes with TTL caching and fast seed fallback."""

import time

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.config import Settings, get_settings
from app.db.models import LearningModuleRecord
from app.db.session import get_db_session
from app.learning.seed import (
    TRACK_SLUG,
    build_learning_snapshot,
    public_visual_config,
    sync_learning_seed,
)

router = APIRouter(prefix="/api/learning", tags=["Learning"])

CACHE_TTL_SECONDS = 60 * 10
_learning_cache: dict[str, tuple[float, "LearningTrackResponse"]] = {}


def clear_learning_cache(track_slug: str | None = None) -> None:
    """Clear cached learning track data (for updates or tests)."""
    if track_slug is None:
        _learning_cache.clear()
    else:
        _learning_cache.pop(track_slug, None)


class KeyTermOut(BaseModel):
    term: str
    definition: str


class SourceRefOut(BaseModel):
    label: str
    url: str


class LearningTopicOut(BaseModel):
    slug: str
    module_slug: str
    lesson_number: str
    title: str
    short_title: str
    summary: str
    reading_minutes: int
    layout_variant: str
    visual_key: str
    what_is_it: str
    why_it_matters: str
    how_it_works: list[str] = Field(default_factory=list)
    business_impact: list[str] = Field(default_factory=list)
    example_payload: dict[str, object] = Field(default_factory=dict)
    key_terms: list[KeyTermOut] = Field(default_factory=list)
    visual_config: dict[str, object] = Field(default_factory=dict)
    sources: list[SourceRefOut] = Field(default_factory=list)
    sort_order: int


class LearningModuleOut(BaseModel):
    slug: str
    title: str
    description: str
    sort_order: int
    topics: list[LearningTopicOut] = Field(default_factory=list)


class LearningTrackResponse(BaseModel):
    track_slug: str
    source_mode: str = "empty"
    cached: bool = False
    total_topics: int = 0
    modules: list[LearningModuleOut] = Field(default_factory=list)


class LearningTopicDetailResponse(BaseModel):
    track_slug: str
    source_mode: str
    module_slug: str
    module_title: str
    topic: LearningTopicOut
    prev_slug: str | None = None
    next_slug: str | None = None
    total_topics: int = 0


def _load_track(
    track_slug: str,
    db: Session,
    settings: Settings | None = None,
) -> LearningTrackResponse:
    active_settings = settings or get_settings()
    now = time.monotonic()
    hit = _learning_cache.get(track_slug)
    if hit is not None and (now - hit[0]) < CACHE_TTL_SECONDS:
        return hit[1].model_copy(update={"cached": True})

    db_available = True
    mod_rows: list[LearningModuleRecord] = []
    try:
        if track_slug == TRACK_SLUG:
            sync_learning_seed(db)
        mod_rows = list(
            db.scalars(
                select(LearningModuleRecord)
                .where(LearningModuleRecord.track_slug == track_slug)
                .order_by(LearningModuleRecord.sort_order)
            ).all()
        )
    except SQLAlchemyError as exc:
        db.rollback()
        db_available = False
        if (
            active_settings.environment == "production"
            and active_settings.storage_backend == "database"
        ):
            raise HTTPException(
                status_code=503,
                detail="Learning database is currently unavailable.",
            ) from exc

    if db_available and mod_rows:
        modules_out = [
            LearningModuleOut(
                slug=m.slug,
                title=m.title,
                description=m.description,
                sort_order=m.sort_order,
                topics=[
                    LearningTopicOut(
                        slug=t.slug,
                        module_slug=m.slug,
                        lesson_number=t.lesson_number,
                        title=t.title,
                        short_title=t.short_title,
                        summary=t.summary,
                        reading_minutes=t.reading_minutes,
                        layout_variant=t.layout_variant,
                        visual_key=t.visual_key,
                        what_is_it=t.what_is_it,
                        why_it_matters=t.why_it_matters,
                        how_it_works=list(t.how_it_works or []),
                        business_impact=list(t.business_impact or []),
                        example_payload=dict(t.example_payload or {}),
                        key_terms=[KeyTermOut(**kt) for kt in (t.key_terms or [])],
                        visual_config=public_visual_config(t.visual_config),
                        sources=[SourceRefOut(**sr) for sr in (t.sources or [])],
                        sort_order=t.sort_order,
                    )
                    for t in sorted(m.topics, key=lambda x: x.sort_order)
                ],
            )
            for m in mod_rows
        ]
        response = LearningTrackResponse(
            track_slug=track_slug,
            source_mode="database",
            cached=False,
            total_topics=sum(len(m.topics) for m in modules_out),
            modules=modules_out,
        )
        _learning_cache[track_slug] = (now, response)
        return response

    snap = build_learning_snapshot(track_slug)
    if snap:
        modules_out = [
            LearningModuleOut(
                slug=str(m["slug"]),
                title=str(m["title"]),
                description=str(m["description"]),
                sort_order=int(m["sort_order"]),  # type: ignore[arg-type]
                topics=[
                    LearningTopicOut(
                        slug=str(t["slug"]),
                        module_slug=str(m["slug"]),
                        lesson_number=str(t["lesson_number"]),
                        title=str(t["title"]),
                        short_title=str(t["short_title"]),
                        summary=str(t["summary"]),
                        reading_minutes=int(t["reading_minutes"]),
                        layout_variant=str(t["layout_variant"]),
                        visual_key=str(t["visual_key"]),
                        what_is_it=str(t["what_is_it"]),
                        why_it_matters=str(t["why_it_matters"]),
                        how_it_works=list(t["how_it_works"]),
                        business_impact=list(t["business_impact"]),
                        example_payload=dict(t["example_payload"]),
                        key_terms=[KeyTermOut(**kt) for kt in t["key_terms"]],
                        visual_config=public_visual_config(dict(t["visual_config"])),
                        sources=[SourceRefOut(**sr) for sr in t["sources"]],
                        sort_order=int(t["sort_order"]),
                    )
                    for t in m["topics"]  # type: ignore[union-attr]
                ],
            )
            for m in snap
        ]
        response = LearningTrackResponse(
            track_slug=track_slug,
            source_mode="backend_seed",
            cached=False,
            total_topics=sum(len(m.topics) for m in modules_out),
            modules=modules_out,
        )
        # Never cache fallback seed responses caused by a transient DB error
        if db_available:
            _learning_cache[track_slug] = (now, response)
        return response

    return LearningTrackResponse(track_slug=track_slug, source_mode="empty", cached=False)


@router.get(
    "/{track_slug}",
    response_model=LearningTrackResponse,
    summary="Fetch full learning track modules, topics, and visual configs",
)
def read_learning_track(
    track_slug: str,
    db: Session = Depends(get_db_session),
    settings: Settings = Depends(get_settings),
) -> LearningTrackResponse:
    return _load_track(track_slug, db, settings)


@router.get(
    "/{track_slug}/topics/{topic_slug}",
    response_model=LearningTopicDetailResponse,
    summary="Fetch a single learning topic with previous/next navigation",
)
def read_learning_topic(
    track_slug: str,
    topic_slug: str,
    db: Session = Depends(get_db_session),
    settings: Settings = Depends(get_settings),
) -> LearningTopicDetailResponse:
    track = _load_track(track_slug, db, settings)
    flat = [(mod, topic) for mod in track.modules for topic in mod.topics]
    for idx, (mod, topic) in enumerate(flat):
        if topic.slug == topic_slug:
            return LearningTopicDetailResponse(
                track_slug=track_slug,
                source_mode=track.source_mode,
                module_slug=mod.slug,
                module_title=mod.title,
                topic=topic,
                prev_slug=flat[idx - 1][1].slug if idx > 0 else None,
                next_slug=flat[idx + 1][1].slug if idx < len(flat) - 1 else None,
                total_topics=len(flat),
            )
    raise HTTPException(status_code=404, detail=f"Learning topic '{topic_slug}' not found.")
