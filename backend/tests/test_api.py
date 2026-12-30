import os
import sys
from pathlib import Path
from unittest.mock import patch

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Ensure project root is importable
ROOT_DIR = Path(__file__).resolve().parents[2]
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

os.environ.setdefault("PAYU_KEY", "test_payu_key")
os.environ.setdefault("PAYU_SALT", "test_payu_salt")
os.environ.setdefault("PAYU_ENV", "TEST")

from backend.app.database import Base, get_db  # noqa: E402
from backend.app.main import app  # noqa: E402
from backend.app.models.models import Seat  # noqa: E402


@pytest.fixture()
def client(tmp_path):
    db_file = tmp_path / "test_tronix.db"
    engine = create_engine(
        f"sqlite:///{db_file}", connect_args={"check_same_thread": False}
    )
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base.metadata.create_all(bind=engine)

    # Seed initial seats row
    db = TestingSessionLocal()
    db.add(
        Seat(
            total_seats=150,
            booked_seats=0,
            available_seats=150,
            early_bird_seats=10,
            early_bird_taken=0,
        )
    )
    db.commit()
    db.close()

    def override_get_db():
        session = TestingSessionLocal()
        try:
            yield session
        finally:
            session.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


# --- Regression tests for existing endpoints (TEST environment only) ---

def test_health_check(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}


def test_get_seats_returns_expected_shape(client):
    res = client.get("/api/seats/available")
    assert res.status_code == 200
    data = res.json()
    assert data["total_seats"] == 150
    assert data["available_seats"] == 150
    assert data["early_bird_available"] == 10


def test_internship_registration_and_payu_test_create(client):
    from types import SimpleNamespace
    with patch(
        "email_validator.validate_email",
        return_value=SimpleNamespace(
            normalized="engineer@example.com",
            local_part="engineer",
            domain="example.com",
        ),
    ):
        reg_res = client.post(
            "/api/register",
            json={
                "name": "Aarav Kulkarni",
                "email": "engineer@example.com",
                "phone": "9876543210",
                "college": "COEP Pune",
                "branch": "Robotics",
                "year": "Final Year",
            },
        )
    assert reg_res.status_code == 200
    reg_data = reg_res.json()
    assert reg_data["payment_status"] == "pending"
    assert reg_data["amount"] == 11799  # Early bird 9999 + 18% GST

    pay_res = client.post(
        "/api/payment/create",
        json={"registration_id": reg_data["id"], "amount": reg_data["amount"]},
    )
    assert pay_res.status_code == 200
    pay_data = pay_res.json()
    assert pay_data["action"] == "https://test.payu.in/_payment"
    assert pay_data["amount"] == 11799
    assert len(pay_data["hash"]) == 128


# --- TDD (RED) tests for new /api/applications endpoint ---

def test_submit_application_success(client, tmp_path, monkeypatch):
    monkeypatch.setenv("UPLOAD_DIR", str(tmp_path / "uploads"))
    pdf_bytes = b"%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n"

    res = client.post(
        "/api/applications",
        data={
            "role_id": "robotics-engineer",
            "role_title": "Robotics Engineer",
            "name": "Meera Joshi",
            "email": "meera@example.com",
            "phone": "+91 9823011223",
            "education": "B.Tech Mechanical & Robotics",
            "experience": "2 years ROS2 & kinematics",
            "portfolio_url": "https://github.com/meerajoshi",
            "cover_note": "Built a 6-DOF manipulator in ROS2.",
        },
        files={"resume": ("meera_resume.pdf", pdf_bytes, "application/pdf")},
    )
    assert res.status_code == 201
    body = res.json()
    assert body["role_id"] == "robotics-engineer"
    assert body["role_title"] == "Robotics Engineer"
    assert body["status"] == "received"
    assert "id" in body
    # Privacy & security: never expose internal filesystem paths
    assert "resume_path" not in body


def test_submit_application_rejects_invalid_file_type(client):
    res = client.post(
        "/api/applications",
        data={
            "role_id": "embedded-systems-engineer",
            "role_title": "Embedded Systems Engineer",
            "name": "Rohan Patil",
            "email": "rohan@example.com",
            "phone": "9823011223",
            "education": "B.E. E&TC",
        },
        files={"resume": ("malware.exe", b"MZ\x90\x00", "application/octet-stream")},
    )
    assert res.status_code == 400


def test_submit_application_rejects_invalid_email(client):
    res = client.post(
        "/api/applications",
        data={
            "role_id": "rd-engineer",
            "role_title": "R&D Engineer",
            "name": "Rohan Patil",
            "email": "not-an-email",
            "phone": "9823011223",
            "education": "B.E. E&TC",
        },
        files={"resume": ("cv.pdf", b"%PDF-1.4\n", "application/pdf")},
    )
    assert res.status_code == 422


def test_applications_list_is_not_publicly_exposed(client):
    res = client.get("/api/applications")
    assert res.status_code in (404, 405)
