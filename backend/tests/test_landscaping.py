"""Backend tests for The Woodlands Custom Landscaping API"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


class TestHealthAndRoot:
    """Health check tests"""

    def test_root_endpoint(self):
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data


class TestEstimateSubmission:
    """POST /api/estimate and GET /api/estimates tests"""

    def test_submit_estimate(self):
        payload = {
            "name": "TEST_John Doe",
            "phone": "281-555-1234",
            "email": "test@example.com",
            "service_type": "Lawn Maintenance",
            "message": "TEST_ Please provide estimate for weekly lawn care."
        }
        response = requests.post(f"{BASE_URL}/api/estimate", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data.get("success") is True
        assert "id" in data
        assert isinstance(data["id"], str)
        print(f"Estimate submitted with id: {data['id']}")
        return data["id"]

    def test_submit_estimate_persists(self):
        payload = {
            "name": "TEST_Persistence Check",
            "phone": "281-555-9999",
            "email": "persist@example.com",
            "service_type": "Landscape Design",
            "message": "TEST_ Check persistence."
        }
        post_resp = requests.post(f"{BASE_URL}/api/estimate", json=payload)
        assert post_resp.status_code == 200
        created_id = post_resp.json()["id"]

        get_resp = requests.get(f"{BASE_URL}/api/estimates")
        assert get_resp.status_code == 200
        estimates = get_resp.json()
        assert isinstance(estimates, list)
        ids = [e.get("id") for e in estimates]
        assert created_id in ids
        print(f"Persistence verified for id: {created_id}")

    def test_get_estimates_returns_list(self):
        response = requests.get(f"{BASE_URL}/api/estimates")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        if data:
            first = data[0]
            assert "name" in first
            assert "email" in first
            assert "service_type" in first
            assert "_id" not in first
        print(f"GET /api/estimates returned {len(data)} records")

    def test_submit_estimate_missing_fields(self):
        """Missing required fields should return 422"""
        payload = {"name": "TEST_Incomplete"}
        response = requests.post(f"{BASE_URL}/api/estimate", json=payload)
        assert response.status_code == 422
        print("Missing fields correctly return 422")
