"""SQLAlchemy 2.x ORM models for sectors, sources, and glossary terms."""

from datetime import date

from sqlalchemy import JSON, Date, ForeignKey, Index, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin


class SectorRecord(TimestampMixin, Base):
    """Persistent representation of a BizSamjho sector guide."""

    __tablename__ = "sectors"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_sectors_slug"),
        Index("ix_sectors_category_region", "category", "region"),
        Index("ix_sectors_status", "status"),
    )

    id: Mapped[str] = mapped_column(String(80), primary_key=True)
    slug: Mapped[str] = mapped_column(String(100), nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    tagline: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=False, default="Industrials")
    region: Mapped[str] = mapped_column(String(100), nullable=False, default="India")
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="published")
    reading_time_minutes: Mapped[int] = mapped_column(Integer, nullable=False, default=10)
    last_reviewed_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    research_type: Mapped[str] = mapped_column(String(64), nullable=False, default="qualitative")
    tags: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
    highlights: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
    analysis_payload: Mapped[dict[str, object]] = mapped_column(JSON, nullable=False, default=dict)

    sources: Mapped[list["SectorSourceRecord"]] = relationship(
        back_populates="sector",
        cascade="all, delete-orphan",
        lazy="selectin",
        order_by="SectorSourceRecord.id",
    )


class SectorSourceRecord(TimestampMixin, Base):
    """Normalized source attribution linked to a sector guide."""

    __tablename__ = "sector_sources"
    __table_args__ = (Index("ix_sector_sources_sector_id", "sector_id"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    sector_id: Mapped[str] = mapped_column(
        String(80), ForeignKey("sectors.id", ondelete="CASCADE"), nullable=False
    )
    title: Mapped[str] = mapped_column(String(300), nullable=False)
    url: Mapped[str] = mapped_column(String(500), nullable=False)
    organization: Mapped[str] = mapped_column(String(200), nullable=False, default="")
    source_type: Mapped[str] = mapped_column(String(64), nullable=False, default="government")
    note: Mapped[str] = mapped_column(Text, nullable=False, default="")
    verified_date: Mapped[date | None] = mapped_column(Date, nullable=True)

    sector: Mapped[SectorRecord] = relationship(back_populates="sources")


class GlossaryTermRecord(TimestampMixin, Base):
    """Persistent plain-language financial and industry glossary entry."""

    __tablename__ = "glossary_terms"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_glossary_terms_slug"),
        Index("ix_glossary_terms_category", "category"),
    )

    id: Mapped[str] = mapped_column(String(80), primary_key=True)
    slug: Mapped[str] = mapped_column(String(100), nullable=False)
    term: Mapped[str] = mapped_column(String(160), nullable=False)
    short_label: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    category: Mapped[str] = mapped_column(String(80), nullable=False)
    simple_explanation: Mapped[str] = mapped_column(Text, nullable=False)
    detailed_definition: Mapped[str] = mapped_column(Text, nullable=False)
    why_it_matters: Mapped[str] = mapped_column(Text, nullable=False, default="")
    example: Mapped[str] = mapped_column(Text, nullable=False, default="")
    formula: Mapped[str | None] = mapped_column(String(250), nullable=True)
    related_sectors: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)


class SectorMetricRecord(TimestampMixin, Base):
    """Auditable sector KPI or time-series metric with explicit provenance."""

    __tablename__ = "sector_metrics"
    __table_args__ = (
        UniqueConstraint(
            "sector_slug", "metric_key", "reporting_period", name="uq_sector_metric_period"
        ),
        Index("ix_sector_metrics_sector_group", "sector_slug", "metric_group"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    sector_slug: Mapped[str] = mapped_column(String(100), nullable=False)
    metric_group: Mapped[str] = mapped_column(String(80), nullable=False)
    metric_key: Mapped[str] = mapped_column(String(100), nullable=False)
    label: Mapped[str] = mapped_column(String(200), nullable=False)
    value_numeric: Mapped[str | None] = mapped_column(String(64), nullable=True)
    unit: Mapped[str] = mapped_column(String(64), nullable=False, default="")
    reporting_period: Mapped[str] = mapped_column(String(64), nullable=False)
    data_classification: Mapped[str] = mapped_column(
        String(32), nullable=False, default="official_historical"
    )
    source_label: Mapped[str] = mapped_column(String(240), nullable=False, default="")
    source_url: Mapped[str] = mapped_column(String(500), nullable=False, default="")
    verified_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    note: Mapped[str] = mapped_column(Text, nullable=False, default="")


class SectorTimelineEventRecord(TimestampMixin, Base):
    """Policy, corporate, commodity, or macro milestone linked to a sector."""

    __tablename__ = "sector_timeline_events"
    __table_args__ = (Index("ix_sector_timeline_sector_slug", "sector_slug"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    sector_slug: Mapped[str] = mapped_column(String(100), nullable=False)
    event_date_label: Mapped[str] = mapped_column(String(64), nullable=False)
    category: Mapped[str] = mapped_column(String(48), nullable=False, default="Policy")
    title: Mapped[str] = mapped_column(String(240), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    affected_segments: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    source_label: Mapped[str] = mapped_column(String(240), nullable=False, default="")
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)


class SectorEntityProfileRecord(TimestampMixin, Base):
    """Structured company/bank profile stored centrally for reusable comparison views."""

    __tablename__ = "sector_entity_profiles"
    __table_args__ = (
        UniqueConstraint("sector_slug", "entity_slug", name="uq_sector_entity_slug"),
        Index("ix_sector_entities_sector_category", "sector_slug", "category"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    sector_slug: Mapped[str] = mapped_column(String(100), nullable=False)
    entity_slug: Mapped[str] = mapped_column(String(100), nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    ticker: Mapped[str] = mapped_column(String(40), nullable=False, default="")
    category: Mapped[str] = mapped_column(String(80), nullable=False, default="")
    reporting_period: Mapped[str] = mapped_column(String(64), nullable=False, default="")
    reporting_basis: Mapped[str] = mapped_column(String(80), nullable=False, default="Standalone")
    source_label: Mapped[str] = mapped_column(String(240), nullable=False, default="")
    verified_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    profile_payload: Mapped[dict[str, object]] = mapped_column(JSON, nullable=False, default=dict)


class SectorSegmentRecord(TimestampMixin, Base):
    """Normalized entries for value chain, segments, regulations, risks, markets & guides."""

    __tablename__ = "sector_segments"
    __table_args__ = (
        UniqueConstraint("sector_slug", "segment_type", "item_key", name="uq_sector_segment_key"),
        Index("ix_sector_segments_sector_type", "sector_slug", "segment_type"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    sector_slug: Mapped[str] = mapped_column(String(100), nullable=False)
    segment_type: Mapped[str] = mapped_column(String(48), nullable=False)
    item_key: Mapped[str] = mapped_column(String(100), nullable=False)
    title: Mapped[str] = mapped_column(String(220), nullable=False)
    subtitle: Mapped[str] = mapped_column(String(260), nullable=False, default="")
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    source_label: Mapped[str] = mapped_column(String(240), nullable=False, default="")
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    details_payload: Mapped[dict[str, object]] = mapped_column(JSON, nullable=False, default=dict)


class LearningModuleRecord(TimestampMixin, Base):
    """Normalized module grouping for cross-industry Business Fundamentals learning."""

    __tablename__ = "learning_modules"
    __table_args__ = (
        UniqueConstraint("track_slug", "slug", name="uq_learning_module_track_slug"),
        Index("ix_learning_modules_track", "track_slug", "sort_order"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    track_slug: Mapped[str] = mapped_column(
        String(80), nullable=False, default="business-fundamentals"
    )
    slug: Mapped[str] = mapped_column(String(80), nullable=False)
    title: Mapped[str] = mapped_column(String(160), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    topics: Mapped[list["LearningTopicRecord"]] = relationship(
        back_populates="module",
        cascade="all, delete-orphan",
        lazy="selectin",
        order_by="LearningTopicRecord.sort_order",
    )


class LearningTopicRecord(TimestampMixin, Base):
    """Normalized learning topic with structured content and flexible visual config JSON."""

    __tablename__ = "learning_topics"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_learning_topics_slug"),
        Index("ix_learning_topics_module_order", "module_id", "sort_order"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    module_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("learning_modules.id", ondelete="CASCADE"), nullable=False
    )
    slug: Mapped[str] = mapped_column(String(100), nullable=False)
    lesson_number: Mapped[str] = mapped_column(String(8), nullable=False)
    title: Mapped[str] = mapped_column(String(220), nullable=False)
    short_title: Mapped[str] = mapped_column(String(100), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    reading_minutes: Mapped[int] = mapped_column(Integer, nullable=False, default=4)
    layout_variant: Mapped[str] = mapped_column(String(48), nullable=False, default="stage")
    visual_key: Mapped[str] = mapped_column(String(80), nullable=False)
    what_is_it: Mapped[str] = mapped_column(Text, nullable=False)
    why_it_matters: Mapped[str] = mapped_column(Text, nullable=False)
    how_it_works: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
    business_impact: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
    example_payload: Mapped[dict[str, object]] = mapped_column(JSON, nullable=False, default=dict)
    key_terms: Mapped[list[dict[str, str]]] = mapped_column(JSON, nullable=False, default=list)
    visual_config: Mapped[dict[str, object]] = mapped_column(JSON, nullable=False, default=dict)
    sources: Mapped[list[dict[str, str]]] = mapped_column(JSON, nullable=False, default=list)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    module: Mapped[LearningModuleRecord] = relationship(back_populates="topics")


class CompanyRecord(TimestampMixin, Base):
    """Persistent company profile with searchable identity columns and flexible profile payload."""

    __tablename__ = "companies"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_companies_slug"),
        Index("ix_companies_related_sector_slug", "related_sector_slug"),
        Index("ix_companies_ticker", "ticker"),
    )

    id: Mapped[str] = mapped_column(String(80), primary_key=True)
    slug: Mapped[str] = mapped_column(String(100), nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    ticker: Mapped[str] = mapped_column(String(40), nullable=False, default="")
    exchange: Mapped[str] = mapped_column(String(32), nullable=False, default="NSE")
    tagline: Mapped[str] = mapped_column(String(300), nullable=False, default="")
    summary: Mapped[str] = mapped_column(Text, nullable=False, default="")
    ecosystem_role: Mapped[str] = mapped_column(String(160), nullable=False, default="")
    related_sector_slug: Mapped[str] = mapped_column(String(100), nullable=False, default="")
    last_reported_period: Mapped[str] = mapped_column(String(64), nullable=False, default="")
    last_verified_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    profile_payload: Mapped[dict[str, object]] = mapped_column(JSON, nullable=False, default=dict)
