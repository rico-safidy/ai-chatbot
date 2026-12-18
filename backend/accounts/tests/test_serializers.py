from django.contrib.auth import get_user_model
from django.test import TestCase
from ..serializers import RegisterSerializer


User = get_user_model()


class RegisterSerializerTests(TestCase):
    def setUp(self):
        self.valid_data = {
            "username": "newuser",
            "email": "newuser@example.com",
            "password": "S3cure!LongPassword9",
            "password2": "S3cure!LongPassword9",
        }

    def test_required_fields_and_write_only_passwords(self):
        serializer = RegisterSerializer()

        self.assertTrue(serializer.fields["username"].required)
        self.assertTrue(serializer.fields["email"].required)
        self.assertTrue(serializer.fields["password"].required)
        self.assertTrue(serializer.fields["password2"].required)
        self.assertTrue(serializer.fields["password"].write_only)
        self.assertTrue(serializer.fields["password2"].write_only)

    def test_valid_data_passes_validation(self):
        serializer = RegisterSerializer(data=self.valid_data)

        self.assertTrue(serializer.is_valid(), serializer.errors)

    def test_email_is_required(self):
        data = {key: value for key, value in self.valid_data.items() if key != "email"}
        serializer = RegisterSerializer(data=data)

        self.assertFalse(serializer.is_valid())
        self.assertIn("email", serializer.errors)

    def test_email_is_trimmed_and_normalized_to_lowercase(self):
        data = {**self.valid_data, "email": "  NewUser@Example.COM  "}
        serializer = RegisterSerializer(data=data)

        self.assertTrue(serializer.is_valid(), serializer.errors)
        self.assertEqual(serializer.validated_data["email"], "newuser@example.com")

    def test_mismatched_passwords_are_rejected(self):
        data = {**self.valid_data, "password2": "Different!Password9"}
        serializer = RegisterSerializer(data=data)

        self.assertFalse(serializer.is_valid())
        self.assertIn("password", serializer.errors)
        self.assertEqual(
            str(serializer.errors["password"][0]),
            "Password fields didn't match.",
        )

    def test_password_that_fails_django_validation_is_rejected(self):
        data = {**self.valid_data, "password": "short", "password2": "short"}
        serializer = RegisterSerializer(data=data)

        self.assertFalse(serializer.is_valid())
        self.assertIn("password", serializer.errors)

    def test_duplicate_email_is_rejected_case_insensitively(self):
        User.objects.create_user(
            username="existinguser",
            email="taken@example.com",
            password="S3cure!LongPassword9",
        )
        data = {**self.valid_data, "email": "TAKEN@example.com"}
        serializer = RegisterSerializer(data=data)

        self.assertFalse(serializer.is_valid())
        self.assertIn("email", serializer.errors)
        self.assertEqual(str(serializer.errors["email"][0]), "Email already used.")

    def test_create_saves_user_with_hashed_password_and_discards_confirmation(self):
        serializer = RegisterSerializer(data=self.valid_data)
        self.assertTrue(serializer.is_valid(), serializer.errors)

        user = serializer.save()

        self.assertEqual(user.username, self.valid_data["username"])
        self.assertEqual(user.email, self.valid_data["email"])
        self.assertTrue(user.check_password(self.valid_data["password"]))
        self.assertNotEqual(user.password, self.valid_data["password"])
        self.assertEqual(User.objects.filter(username="newuser").count(), 1)
        self.assertNotIn("password2", serializer.data)

    def test_create_does_not_mutate_validated_data(self):
        serializer = RegisterSerializer(data=self.valid_data)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        validated_data = dict(serializer.validated_data)

        serializer.create(validated_data)

        self.assertIn("password2", validated_data)

