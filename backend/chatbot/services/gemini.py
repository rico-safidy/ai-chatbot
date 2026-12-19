from django.conf import settings
from django.core.exceptions import ImproperlyConfigured

from google import genai
from google.genai import types


class GeminiServiceError(Exception):
    """Raised when Gemini cannot generate a response."""


class GeminiService:
    """Handles communication with the Gemini API."""

    def __init__(self):
        api_key = settings.GEMINI_API_KEY

        if not api_key:
            raise ImproperlyConfigured("GEMINI_API_KEY is not configured.")

        self.client = genai.Client(api_key=api_key)
        self.model = settings.GEMINI_MODEL
        self.max_history = settings.GEMINI_MAX_HISTORY_MESSAGES

    def _get_history(self, conversation):
        """Retrieve and format the latest conversation messages."""

        messages = list(
            conversation.messages.order_by("-created_at", "-pk")[: self.max_history]
        )

        messages.reverse()

        history = []

        for message in messages:
            role = "user" if message.role == "user" else "model"

            history.append(
                types.Content(
                    role=role,
                    parts=[types.Part(text=message.content)],
                )
            )

        # Gemini conversations must start with a user message.
        if history and history[0].role == "model":
            history.pop(0)

        return history

    def generate_response(self, conversation, user_message):
        """
        Generate a response using the previous conversation history.
        The new user message must not yet be saved in the database.
        """

        history = self._get_history(conversation)

        try:
            chat = self.client.chats.create(
                model=self.model,
                history=history,
            )

            response = chat.send_message(user_message)

            if not response.text:
                raise GeminiServiceError("Gemini returned an empty response.")

            return response.text

        except GeminiServiceError:
            raise

        except Exception as exc:
            raise GeminiServiceError(
                "Unable to generate a response with Gemini."
            ) from exc
