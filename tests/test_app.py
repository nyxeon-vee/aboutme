from unittest.mock import patch

import pytest
from src.app import app


@pytest.fixture
def client():
    app.config.update(TESTING=True)
    with app.test_client() as client:
        yield client


@pytest.mark.parametrize("path", ["/", "/delivery-app", "/song-game", "/this-site", "/contact"])
def test_get_routes_return_200(client, path):
    response = client.get(path)
    assert response.status_code == 200


def test_contact_get_shows_form(client):
    response = client.get("/contact")
    assert b"contact-form" in response.data


def test_contact_post_shows_confirmation(client):
    with patch("src.app.send_contact") as mock_send_contact:
        response = client.post(
            "/contact",
            data={"name": "Test", "email": "test@example.com", "message": "Hi"},
        )
    assert response.status_code == 200
    assert b"Message sent" in response.data
    mock_send_contact.assert_called_once()
