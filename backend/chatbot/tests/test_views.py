from unittest.mock import patch

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from chatbot.models import Conversation, Message

User = get_user_model()


class MessageListCreateViewTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="chat-test-user",
            password="safe-test-password",
        )

        self.other_user = User.objects.create_user(
            username="other-chat-user",
            password="safe-test-password",
        )

        self.conversation = Conversation.objects.create(
            user=self.user,
            title="Test conversation",
        )

        self.other_conversation = Conversation.objects.create(
            user=self.other_user,
            title="Other conversation",
        )

        self.client.force_authenticate(user=self.user)

        self.url = f"/api/chat/conversations/{self.conversation.pk}/messages/"

    @patch("chatbot.views.GeminiService")
    def test_authenticated_user_can_send_message(self, gemini_service_mock):
        gemini_service_mock.return_value.generate_response.return_value = (
            "Hello! I am Gemini."
        )

        response = self.client.post(
            self.url,
            {"content": "Hello Gemini!"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        self.assertEqual(
            response.data["user_message"]["content"],
            "Hello Gemini!",
        )

        self.assertEqual(
            response.data["assistant_message"]["content"],
            "Hello! I am Gemini.",
        )

        self.assertEqual(
            Message.objects.filter(conversation=self.conversation).count(),
            2,
        )

    @patch("chatbot.views.GeminiService")
    def test_message_is_saved_with_correct_roles(self, gemini_service_mock):
        gemini_service_mock.return_value.generate_response.return_value = (
            "Assistant response"
        )

        self.client.post(
            self.url,
            {"content": "User question"},
            format="json",
        )

        messages = list(self.conversation.messages.order_by("created_at", "pk"))

        self.assertEqual(len(messages), 2)
        self.assertEqual(messages[0].role, Message.Role.USER)
        self.assertEqual(messages[1].role, Message.Role.ASSISTANT)

    @patch("chatbot.views.GeminiService")
    def test_gemini_receives_conversation_and_user_message(
        self,
        gemini_service_mock,
    ):
        gemini_service_mock.return_value.generate_response.return_value = (
            "Assistant response"
        )

        self.client.post(
            self.url,
            {"content": "What is Python?"},
            format="json",
        )

        gemini_service_mock.return_value.generate_response.assert_called_once_with(
            conversation=self.conversation,
            user_message="What is Python?",
        )

    @patch("chatbot.views.GeminiService")
    def test_user_cannot_send_message_to_another_users_conversation(
        self,
        gemini_service_mock,
    ):
        response = self.client.post(
            f"/api/chat/conversations/{self.other_conversation.pk}/messages/",
            {"content": "Hello"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        gemini_service_mock.assert_not_called()

    @patch("chatbot.views.GeminiService")
    def test_empty_message_is_rejected(self, gemini_service_mock):
        response = self.client.post(
            self.url,
            {"content": "   "},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        gemini_service_mock.assert_not_called()

        self.assertEqual(
            self.conversation.messages.count(),
            0,
        )

    @patch("chatbot.views.GeminiService")
    def test_gemini_error_returns_service_unavailable(
        self,
        gemini_service_mock,
    ):
        from chatbot.services.gemini import GeminiServiceError

        gemini_service_mock.return_value.generate_response.side_effect = (
            GeminiServiceError("API unavailable")
        )

        response = self.client.post(
            self.url,
            {"content": "Hello Gemini"},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_503_SERVICE_UNAVAILABLE,
        )

        self.assertEqual(self.conversation.messages.count(), 0)

    def test_unauthenticated_user_cannot_send_message(self):
        self.client.force_authenticate(user=None)

        response = self.client.post(
            self.url,
            {"content": "Hello Gemini"},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )