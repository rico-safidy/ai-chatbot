from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Conversation, Message
from .serializers import ConversationSerializer, MessageSerializer
from .services.gemini import GeminiService, GeminiServiceError

import logging

logger = logging.getLogger(__name__)


def _title_from_message(content):
    title = " ".join(content.split())
    if len(title) > 60:
        return f"{title[:59].rstrip()}…"
    return title


class ConversationListCreateView(generics.ListCreateAPIView):
    serializer_class = ConversationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ConversationDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ConversationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user)


class MessageListCreateView(generics.ListCreateAPIView):
    serializer_class = MessageSerializer
    permission_classes = [IsAuthenticated]

    def get_conversation(self):
        return get_object_or_404(
            Conversation.objects.filter(user=self.request.user),
            pk=self.kwargs["conversation_pk"],
        )

    def get_queryset(self):
        return self.get_conversation().messages.all()

    def create(self, request, *args, **kwargs):
        conversation = self.get_conversation()

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user_content = serializer.validated_data["content"]

        try:
            gemini_service = GeminiService()
            assistant_content = gemini_service.generate_response(
                conversation=conversation,
                user_message=user_content,
            )

        except GeminiServiceError:
            return Response(
                {"detail": "Unable to generate a response. Please try again."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        with transaction.atomic():
            update_fields = ["updated_at"]
            if not conversation.messages.exists() and conversation.title in (
                "",
                "Nouvelle discussion",
            ):
                conversation.title = _title_from_message(user_content)
                update_fields.append("title")

            user_message = Message.objects.create(
                conversation=conversation,
                role=Message.Role.USER,
                content=user_content,
            )

            assistant_message = Message.objects.create(
                conversation=conversation,
                role=Message.Role.ASSISTANT,
                content=assistant_content,
            )

            conversation.save(update_fields=tuple(update_fields))

        return Response(
            {
                "user_message": MessageSerializer(user_message).data,
                "assistant_message": MessageSerializer(assistant_message).data,
            },
            status=status.HTTP_201_CREATED,
        )
