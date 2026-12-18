from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken


User = get_user_model()


class RegisterViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.url = reverse("accounts:register")
        self.valid_data = {
            "username": "newuser",
            "email": "newuser@example.com",
            "password": "S3cure!LongPassword9",
            "password2": "S3cure!LongPassword9",
        }

    def test_register_creates_user_and_returns_safe_response(self):
        response = self.client.post(self.url, self.valid_data, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        user = User.objects.get(username="newuser")
        self.assertEqual(user.email, "newuser@example.com")
        self.assertTrue(user.check_password(self.valid_data["password"]))
        self.assertNotIn("password", response.data)
        self.assertNotIn("password2", response.data)

    def test_register_rejects_mismatched_passwords(self):
        data = {**self.valid_data, "password2": "Different!Password9"}

        response = self.client.post(self.url, data, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("password", response.data)
        self.assertFalse(User.objects.exists())

    def test_register_rejects_duplicate_email(self):
        User.objects.create_user(
            username="existinguser",
            email="newuser@example.com",
            password="S3cure!LongPassword9",
        )

        response = self.client.post(self.url, self.valid_data, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("email", response.data)
        self.assertEqual(User.objects.count(), 1)


class MeViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.url = reverse("accounts:me")
        self.user = User.objects.create_user(
            username="currentuser",
            email="current@example.com",
            password="S3cure!LongPassword9",
        )

    def test_me_requires_authentication(self):
        response = self.client.get(self.url)

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_returns_authenticated_users_profile(self):
        access_token = str(RefreshToken.for_user(self.user).access_token)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access_token}")

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            response.data,
            {
                "id": self.user.id,
                "username": "currentuser",
                "email": "current@example.com",
            },
        )
