"""Shared pytest fixtures for BizSamjho backend tests."""

import pytest
from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import create_app


@pytest.fixture()
def client() -> TestClient:
    app = create_app(Settings(environment="test", storage_backend="memory"))
    return TestClient(app)
