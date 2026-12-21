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
    slug: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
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
    slug: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    term: Mapped[str] = mapped_column(String(160), nullable=False)
    short_label: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    category: Mapped[str] = mapped_column(String(80), nullable=False)
    simple_explanation: Mapped[str] = mapped_column(Text, nullable=False)
    detailed_definition: Mapped[str] = mapped_column(Text, nullable=False)
    why_it_matters: Mapped[str] = mapped_column(Text, nullable=False, default="")
    example: Mapped[str] = mapped_column(Text, nullable=False, default="")
    formula: Mapped[str | None] = mapped_column(String(250), nullable=True)
    related_sectors: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
