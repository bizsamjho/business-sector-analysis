"""Application configuration powered by Pydantic Settings."""

from functools import lru_cache
from typing import Literal

from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Centralized, environment-driven application settings."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = "BizSamjho API"
    app_tagline: str = "Understand Businesses. Beyond the Numbers."
    app_version: str = "0.1.0"
    environment: Literal["development", "staging", "production", "test"] = "development"
    debug: bool = False
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"] = "INFO"

    # Storage backend: "memory" uses curated static modules; "database" uses SQLAlchemy.
    storage_backend: Literal["memory", "database"] = "memory"
    database_url: str = Field(
        default="postgresql+psycopg://bizsamjho:bizsamjho@localhost:5432/bizsamjho",
        description="SQLAlchemy database connection URI.",
    )
    db_connect_timeout_seconds: int = Field(default=5, ge=1, le=60)
    db_pool_pre_ping: bool = True

    # Comma-separated string or JSON list via CORS_ORIGINS env var.
    cors_origins: list[str] = Field(
        default_factory=lambda: ["http://localhost:5173", "http://127.0.0.1:5173"]
    )
    cors_allow_methods: list[str] = Field(default_factory=lambda: ["GET", "OPTIONS"])
    cors_allow_headers: list[str] = Field(default_factory=lambda: ["Accept", "Content-Type"])

    # Pagination safeguards.
    default_page_limit: int = Field(default=20, ge=1, le=100)
    max_page_limit: int = Field(default=100, ge=1, le=200)

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: str | list[str]) -> list[str]:
        if isinstance(value, str):
            stripped = value.strip()
            if not stripped:
                return []
            if stripped.startswith(("[", "{")):
                import json

                parsed = json.loads(stripped)
                if not isinstance(parsed, list):
                    raise ValueError("CORS_ORIGINS JSON value must be a list of strings")
                origins = [str(item).strip() for item in parsed if str(item).strip()]
            else:
                origins = [origin.strip() for origin in stripped.split(",") if origin.strip()]
            return origins
        return [str(origin).strip() for origin in value if str(origin).strip()]

    @model_validator(mode="after")
    def validate_production_safety(self) -> "Settings":
        """Fail loudly if production runs without a database or with default dev credentials."""
        if self.environment == "production":
            if self.storage_backend != "database":
                raise ValueError(
                    "PRODUCTION CONFIG ERROR: STORAGE_BACKEND must be 'database' in production."
                )
            if "bizsamjho:bizsamjho@localhost" in self.database_url:
                raise ValueError(
                    "PRODUCTION CONFIG ERROR: Default development DATABASE_URL credentials "
                    "are forbidden in production."
                )
        return self


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()


# Backwards-compatible module-level reference for older imports.
DATABASE_URL: str = get_settings().database_url
