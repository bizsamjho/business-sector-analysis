"""FastAPI dependency injection providers for repositories and services."""

from collections.abc import Generator
from functools import lru_cache

from fastapi import Depends

from app.companies.repository import InMemoryCompanyRepository, SQLAlchemyCompanyRepository
from app.companies.service import CompanyService
from app.core.config import Settings, get_settings
from app.db.session import get_session_factory
from app.glossary.repository import InMemoryGlossaryRepository, SQLAlchemyGlossaryRepository
from app.glossary.service import GlossaryService
from app.sectors.repository import InMemorySectorRepository, SQLAlchemySectorRepository
from app.sectors.service import SectorService


@lru_cache(maxsize=1)
def _memory_sector_repository() -> InMemorySectorRepository:
    return InMemorySectorRepository()


@lru_cache(maxsize=1)
def _memory_glossary_repository() -> InMemoryGlossaryRepository:
    return InMemoryGlossaryRepository()


@lru_cache(maxsize=1)
def _memory_company_repository() -> InMemoryCompanyRepository:
    return InMemoryCompanyRepository()


def get_sector_service(
    settings: Settings = Depends(get_settings),
) -> Generator[SectorService, None, None]:
    """Yield a SectorService bound to the active storage backend."""
    if settings.storage_backend == "database":
        session = get_session_factory()()
        try:
            yield SectorService(SQLAlchemySectorRepository(session))
        finally:
            session.close()
    else:
        yield SectorService(_memory_sector_repository())


def get_glossary_service(
    settings: Settings = Depends(get_settings),
) -> Generator[GlossaryService, None, None]:
    """Yield a GlossaryService bound to the active storage backend."""
    if settings.storage_backend == "database":
        session = get_session_factory()()
        try:
            yield GlossaryService(SQLAlchemyGlossaryRepository(session))
        finally:
            session.close()
    else:
        yield GlossaryService(_memory_glossary_repository())


def get_company_service(
    settings: Settings = Depends(get_settings),
) -> Generator[CompanyService, None, None]:
    """Yield a CompanyService bound to the active storage backend."""
    if settings.storage_backend == "database":
        session = get_session_factory()()
        try:
            yield CompanyService(SQLAlchemyCompanyRepository(session))
        finally:
            session.close()
    else:
        yield CompanyService(_memory_company_repository())
