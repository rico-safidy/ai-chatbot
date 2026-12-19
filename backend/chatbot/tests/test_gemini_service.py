from types import SimpleNamespace
from unittest.mock import Mock, patch

from django.contrib.auth import get_user_model
from django.core.exceptions import ImproperlyConfigured
from django.test import TestCase, override_settings

from chatbot.models import Conversation, Message
from chatbot.services.gemini import GeminiService, GeminiServiceError


User = get_user_model()


@override_settings(
    GEMINI_API_KEY="test-api-key",
    GEMINI_MODEL="test-model",
    GEMINI_MAX_HISTORY_MESSAGES=20,
)
class GeminiServiceTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="gemini-test-user",
            password="safe-test-password",
        )
        self.conversation = Conversation.objects.create(user=self.user)

        self.client_mock = Mock()
        self.client_patcher = patch(
            "chatbot.services.gemini.genai.Client",
            return_value=self.client_mock,
        )
        self.genai_client = self.client_patcher.start()
        self.addCleanup(self.client_patcher.stop)

        self.service = GeminiService()

    def test_history_contains_only_the_20_most_recent_messages(self):
        for index in range(25):
            Message.objects.create(
                conversation=self.conversation,
                role=Message.Role.USER,
                content=f"message-{index}",
            )

        history = self.service._get_history(self.conversation)

        self.assertEqual(len(history), 20)
        self.assertEqual(
            [item.parts[0].text for item in history],
            [f"message-{index}" for index in range(5, 25)],
        )

    def test_history_converts_django_roles_to_gemini_roles(self):
        Message.objects.create(
            conversation=self.conversation,
            role=Message.Role.USER,
            content="Hello",
        )
        Message.objects.create(
            conversation=self.conversation,
            role=Message.Role.ASSISTANT,
            content="Hi",
        )
        Message.objects.create(
            conversation=self.conversation,
            role=Message.Role.USER,
            content="How are you?",
        )

        history = self.service._get_history(self.conversation)

        self.assertEqual([item.role for item in history], ["user", "model", "user"])
        self.assertEqual(
            [item.parts[0].text for item in history],
            ["Hello", "Hi", "How are you?"],
        )

    def test_history_discards_leading_assistant_message(self):
        Message.objects.create(
            conversation=self.conversation,
            role=Message.Role.ASSISTANT,
            content="Earlier answer",
        )
        Message.objects.create(
            conversation=self.conversation,
            role=Message.Role.USER,
            content="Latest question",
        )

        history = self.service._get_history(self.conversation)

        self.assertEqual(len(history), 1)
        self.assertEqual(history[0].role, "user")
        self.assertEqual(history[0].parts[0].text, "Latest question")

    def test_generate_response_returns_gemini_text(self):
        previous_message = Message.objects.create(
            conversation=self.conversation,
            role=Message.Role.USER,
            content="Earlier question",
        )
        chat = Mock()
        chat.send_message.return_value = SimpleNamespace(text="Generated answer")
        self.client_mock.chats.create.return_value = chat

        result = self.service.generate_response(
            self.conversation,
            "Current question",
        )

        self.assertEqual(result, "Generated answer")
        self.genai_client.assert_called_once_with(api_key="test-api-key")
        self.client_mock.chats.create.assert_called_once_with(
            model="test-model",
            history=self.service._get_history(self.conversation),
        )
        chat.send_message.assert_called_once_with("Current question")
        self.assertTrue(Message.objects.filter(pk=previous_message.pk).exists())

    def test_generate_response_wraps_api_errors(self):
        self.client_mock.chats.create.side_effect = RuntimeError("API unavailable")

        with self.assertRaisesRegex(
            GeminiServiceError,
            "Unable to generate a response with Gemini",
        ) as error:
            self.service.generate_response(self.conversation, "Hello")

        self.assertIsInstance(error.exception.__cause__, RuntimeError)

    def test_generate_response_wraps_errors_while_sending_message(self):
        chat = Mock()
        chat.send_message.side_effect = RuntimeError("Generation failed")
        self.client_mock.chats.create.return_value = chat

        with self.assertRaisesRegex(
            GeminiServiceError,
            "Unable to generate a response with Gemini",
        ) as error:
            self.service.generate_response(self.conversation, "Hello")

        self.assertIsInstance(error.exception.__cause__, RuntimeError)

    def test_generate_response_rejects_empty_api_response(self):
        chat = Mock()
        chat.send_message.return_value = SimpleNamespace(text="")
        self.client_mock.chats.create.return_value = chat

        with self.assertRaisesRegex(
            GeminiServiceError,
            "Gemini returned an empty response",
        ):
            self.service.generate_response(self.conversation, "Hello")

    @override_settings(GEMINI_API_KEY="")
    def test_service_requires_an_api_key(self):
        with self.assertRaisesRegex(
            ImproperlyConfigured,
            "GEMINI_API_KEY is not configured",
        ):
            GeminiService()

