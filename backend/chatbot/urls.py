from django.urls import path

from .views import (
    ConversationDetailView,
    ConversationListCreateView,
    MessageListCreateView,
)

app_name = "chatbot"

urlpatterns = [
    path(
        "conversations/", ConversationListCreateView.as_view(), name="conversation-list"
    ),
    path(
        "conversations/<int:pk>/",
        ConversationDetailView.as_view(),
        name="conversation-detail",
    ),
    path(
        "conversations/<int:conversation_pk>/messages/",
        MessageListCreateView.as_view(),
        name="message-list-create",
    ),
]
