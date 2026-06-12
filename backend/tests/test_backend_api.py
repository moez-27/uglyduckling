"""Backend API tests for Ugly Duckling Growth landing page."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://growth-audit-demo.preview.emergentagent.com").rstrip("/")
# Also try to read from frontend .env to ensure parity
try:
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
                break
except Exception:
    pass

API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_health_ok(self, session):
        r = session.get(f"{API}/health", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert "email_configured" in data
        assert isinstance(data["email_configured"], bool)
        # In current setup RESEND_API_KEY blank -> false
        assert data["email_configured"] is False

    def test_root(self, session):
        r = session.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        assert r.json().get("status") == "ok"


# ---------- Audit Submissions ----------
VALID_PAYLOAD = {
    "business_type": "cafe_restaurant",
    "goal": "walk_ins",
    "has_website": "yes",
    "full_name": "TEST_John Smith",
    "business_name": "TEST_Acme Cafe",
    "suburb": "TEST_Bondi",
    "contact_method": "email",
    "contact_value": "test@example.com",
}


class TestAuditSubmissionCreate:
    def test_create_valid_submission_persists(self, session):
        r = session.post(f"{API}/audit-submissions", json=VALID_PAYLOAD, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        # response data assertions
        assert data["business_type"] == VALID_PAYLOAD["business_type"]
        assert data["goal"] == VALID_PAYLOAD["goal"]
        assert data["has_website"] == VALID_PAYLOAD["has_website"]
        assert data["full_name"] == VALID_PAYLOAD["full_name"]
        assert data["business_name"] == VALID_PAYLOAD["business_name"]
        assert data["suburb"] == VALID_PAYLOAD["suburb"]
        assert data["contact_method"] == VALID_PAYLOAD["contact_method"]
        assert data["contact_value"] == VALID_PAYLOAD["contact_value"]
        assert isinstance(data.get("id"), str) and len(data["id"]) > 0
        assert "created_at" in data
        # Email not configured -> should be False
        assert data["email_sent"] is False

        created_id = data["id"]

        # Verify it persists via GET
        r2 = session.get(f"{API}/audit-submissions", timeout=20)
        assert r2.status_code == 200
        rows = r2.json()
        assert isinstance(rows, list)
        assert any(row["id"] == created_id for row in rows)

    def test_list_sorted_desc(self, session):
        # create two with small delay
        import time
        r1 = session.post(f"{API}/audit-submissions", json={**VALID_PAYLOAD, "business_name": "TEST_Sort_A"}, timeout=20)
        assert r1.status_code == 200
        time.sleep(1.1)
        r2 = session.post(f"{API}/audit-submissions", json={**VALID_PAYLOAD, "business_name": "TEST_Sort_B"}, timeout=20)
        assert r2.status_code == 200

        rows = session.get(f"{API}/audit-submissions", timeout=20).json()
        # First two TEST_Sort rows should appear with B before A (desc by created_at)
        sort_rows = [r for r in rows if r["business_name"].startswith("TEST_Sort_")]
        assert len(sort_rows) >= 2
        # The first occurrence of TEST_Sort_* should be B
        assert sort_rows[0]["business_name"] == "TEST_Sort_B"

    @pytest.mark.parametrize("business_type", [
        "cafe_restaurant", "clinic_dental", "gym_fitness", "salon_beauty",
        "retail", "trades_services", "other",
    ])
    def test_all_business_types(self, session, business_type):
        payload = {**VALID_PAYLOAD, "business_type": business_type}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        assert r.json()["business_type"] == business_type

    @pytest.mark.parametrize("goal", [
        "walk_ins", "bookings_reservations", "online_orders", "enquiries", "repeat_customers",
    ])
    def test_all_goals(self, session, goal):
        payload = {**VALID_PAYLOAD, "goal": goal}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 200
        assert r.json()["goal"] == goal

    @pytest.mark.parametrize("has_website", ["yes", "no", "sort_of"])
    def test_all_website(self, session, has_website):
        payload = {**VALID_PAYLOAD, "has_website": has_website}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 200
        assert r.json()["has_website"] == has_website

    @pytest.mark.parametrize("contact_method,contact_value", [
        ("phone", "+61400123456"),
        ("email", "owner@biz.com"),
        ("whatsapp", "+61400123456"),
    ])
    def test_all_contact_methods(self, session, contact_method, contact_value):
        payload = {**VALID_PAYLOAD, "contact_method": contact_method, "contact_value": contact_value}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 200
        d = r.json()
        assert d["contact_method"] == contact_method
        assert d["contact_value"] == contact_value


class TestAuditSubmissionValidation:
    def test_invalid_business_type(self, session):
        payload = {**VALID_PAYLOAD, "business_type": "invalid"}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 422

    def test_invalid_goal(self, session):
        payload = {**VALID_PAYLOAD, "goal": "more_money"}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 422

    def test_invalid_has_website(self, session):
        payload = {**VALID_PAYLOAD, "has_website": "maybe"}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 422

    def test_invalid_contact_method(self, session):
        payload = {**VALID_PAYLOAD, "contact_method": "telegram"}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 422

    def test_missing_required_fields(self, session):
        payload = {"business_type": "retail"}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 422

    def test_empty_strings_rejected(self, session):
        payload = {**VALID_PAYLOAD, "full_name": "", "business_name": "", "suburb": ""}
        r = session.post(f"{API}/audit-submissions", json=payload, timeout=20)
        assert r.status_code == 422
