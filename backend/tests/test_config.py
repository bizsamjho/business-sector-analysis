"""Configuration parsing and validation tests."""

import pytest

from app.core.config import Settings


def test_cors_origins_comma_and_json_parsing() -> None:
    s1 = Settings(cors_origins="https://a.example, https://b.example")  # type: ignore[arg-type]
    assert s1.cors_origins == ["https://a.example", "https://b.example"]

    s2 = Settings(cors_origins='["https://c.example"]')  # type: ignore[arg-type]
    assert s2.cors_origins == ["https://c.example"]

    s3 = Settings(cors_origins="")  # type: ignore[arg-type]
    assert s3.cors_origins == []


def test_invalid_cors_json_rejected() -> None:
    with pytest.raises(ValueError):
        Settings(cors_origins='{"origin": "https://bad.example"}')  # type: ignore[arg-type]
