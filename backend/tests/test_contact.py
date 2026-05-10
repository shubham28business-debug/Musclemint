import os
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://fuel-fitness-nasik.preview.emergentagent.com').rstrip('/')


def test_root():
    r = requests.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    assert "message" in r.json()


def test_contact_create_and_list():
    payload = {"name": "TEST_User", "phone": "9999999999", "message": "hi"}
    r = requests.post(f"{BASE_URL}/api/contact", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == "TEST_User"
    assert data["phone"] == "9999999999"
    assert "id" in data and isinstance(data["id"], str)
    assert "_id" not in data

    r2 = requests.get(f"{BASE_URL}/api/contact")
    assert r2.status_code == 200
    items = r2.json()
    assert isinstance(items, list)
    assert any(c.get("id") == data["id"] for c in items)
    for c in items:
        assert "_id" not in c


def test_contact_missing_name():
    r = requests.post(f"{BASE_URL}/api/contact", json={"name": "", "phone": "123"})
    assert r.status_code == 400


def test_contact_missing_phone():
    r = requests.post(f"{BASE_URL}/api/contact", json={"name": "x", "phone": ""})
    assert r.status_code == 400


def test_contact_missing_field_validation():
    r = requests.post(f"{BASE_URL}/api/contact", json={"name": "x"})
    assert r.status_code in (400, 422)
