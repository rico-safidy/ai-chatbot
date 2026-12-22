import {
  ArrowUp,
  Copy,
  LoaderCircle,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { api } from "../services/api";
import { conversationTitleFromMessage } from "../utils/conversationTitle";
import logo from "../../public/favicon.svg";

function Conversation() {
  const {
    activeConversation,
    activeId,
    user,
    isReady,
    conversationError,
    onConversationUpsert,
  } = useOutletContext();
  const [messageData, setMessageData] = useState({
    userId: null,
    conversationId: null,
    items: [],
    error: "",
  });
  const isCurrentMessageData = messageData.userId === user?.id && messageData.conversationId === activeId;
  const messages = useMemo(
    () => isCurrentMessageData ? messageData.items : [],
    [isCurrentMessageData, messageData.items],
  );
  const messageError = isCurrentMessageData ? messageData.error : "";
  const isLoading = Boolean(
    activeId && user && !activeConversation?.isDraft && !isCurrentMessageData,
  );
  const [isSending, setIsSending] = useState(false);
  const [pendingMessage, setPendingMessage] = useState("");
  const [pendingConversationKey, setPendingConversationKey] = useState(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const messagesRef = useRef(null);

  useEffect(() => {
    if (!activeId || !user || activeConversation?.isDraft) return;

    let isMounted = true;
    api.messages(activeId)
      .then((items) => {
        if (isMounted) setMessageData({ userId: user.id, conversationId: activeId, items, error: "" });
      })
      .catch((requestError) => {
        if (isMounted) {
          setMessageData({ userId: user.id, conversationId: activeId, items: [], error: requestError.message });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [activeId, activeConversation?.isDraft, user]);

  useEffect(() => {
    if (!isLoading && messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [activeId, isLoading, isSending, messages, pendingMessage]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content || !user || isSending || isLoading) return;

    setError("");
    setIsSending(true);
    setPendingMessage(content);
    setPendingConversationKey(activeId ?? "new");
    setDraft("");
    let conversation = activeConversation;
    const replaceId = conversation?.isDraft ? conversation.id : null;
    let shouldUpsertConversation = false;
    try {
      if (!conversation || conversation.isDraft) {
        conversation = await api.createConversation(
          conversationTitleFromMessage(content),
        );
        shouldUpsertConversation = true;
      } else if (
        messages.length === 0 &&
        (!conversation.title || conversation.title === "Nouvelle discussion")
      ) {
        conversation = await api.updateConversation(conversation.id, {
          title: conversationTitleFromMessage(content),
        });
        shouldUpsertConversation = true;
      }

      const result = await api.sendMessage(conversation.id, content);
      setMessageData((current) => ({
        userId: user.id,
        conversationId: conversation.id,
        items: [
          ...(current.userId === user.id && current.conversationId === conversation.id
            ? current.items
            : messages),
          result.user_message,
          result.assistant_message,
        ],
        error: "",
      }));
      setPendingMessage("");
      if (shouldUpsertConversation) {
        onConversationUpsert(conversation, replaceId);
      }
    } catch (requestError) {
      setPendingMessage("");
      setDraft(content);
      if (shouldUpsertConversation) {
        onConversationUpsert(conversation, replaceId);
      }
      setError(requestError.message);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopy = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      setError("Impossible de copier ce message depuis ce navigateur.");
    }
  };

  const visibleError = error || messageError || conversationError;

  return (
    <section className="mx-auto flex h-full min-h-0 w-full max-w-4xl flex-col px-4 sm:px-8">
      <div
        ref={messagesRef}
        className="hide-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain py-2 sm:py-4"
      >
        <div className="mb-6 border-b border-white/[0.07] pb-4 sm:mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-300/80">
            Conversation
          </p>
          <h1 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {activeConversation?.title ?? "Nouvelle discussion"}
          </h1>
        </div>

        {visibleError && (
          <p role="alert" className="mb-5 rounded-xl border border-red-400/15 bg-red-400/[0.06] px-4 py-3 text-sm text-red-200">
            {visibleError}
          </p>
        )}

        {!isReady ? (
          <p className="py-12 text-center text-sm text-slate-500">
            Vérification de la session...
          </p>
        ) : !user ? (
          <div className="flex min-h-[35vh] flex-col items-center justify-center text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-300/10 bg-blue-400/10 text-blue-300">
              <MessageSquare size={23} />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-slate-200">
              Connectez-vous pour retrouver vos discussions
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Les conversations sont associées à votre compte.
            </p>
            <Link
              to="/"
              className="mt-5 rounded-lg px-3 py-2 text-sm font-semibold text-blue-300 transition hover:bg-blue-400/10 hover:text-blue-200"
            >
              Retour à l’accueil pour se connecter
            </Link>
          </div>
        ) : !activeConversation ? (
          <div className="flex min-h-[35vh] flex-col items-center justify-center text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-300/10 bg-blue-400/10 text-blue-300">
              <MessageSquare size={23} />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-slate-200">
              Commencez une nouvelle discussion
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Écrivez votre premier message ci-dessous ; la discussion sera créée après son envoi.
            </p>
          </div>
        ) : isLoading ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Chargement des messages...
          </p>
        ) : messages.length === 0 ? (
          <div className="flex min-h-[30vh] flex-col items-center justify-center text-center">
            <Sparkles size={22} className="text-blue-300" />
            <p className="mt-3 text-sm text-slate-400">
              {activeConversation?.isDraft
                ? "Votre discussion sera créée avec le premier message envoyé."
                : "Envoyez un message pour commencer cette conversation."}
            </p>
          </div>
        ) : (
          <div className="space-y-8 pb-4">
            {messages.map((message) =>
              message.role === "user" ? (
                <div
                  key={message.id}
                  className="ml-auto max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-br-md border border-blue-300/10 bg-blue-500/10 px-4 py-3.5 text-sm leading-6 text-blue-50 sm:max-w-[78%] sm:px-5"
                >
                  {message.content}
                </div>
              ) : (
                <article key={message.id} className="flex gap-3 sm:gap-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-blue-300/10 bg-blue-500/15 shadow-lg shadow-blue-500/10">
                    <img src={logo} alt="" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 text-sm font-medium text-slate-200">
                      Nexa AI
                    </div>
                    <div className="whitespace-pre-wrap rounded-2xl rounded-tl-md border border-white/[0.07] bg-[#101728] p-4 text-sm leading-7 text-slate-300 sm:p-5">
                      {message.content}
                      <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                        <button
                          type="button"
                          onClick={() => handleCopy(message.content)}
                          aria-label="Copier la réponse"
                          className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200"
                        >
                          <Copy size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        )}

        {pendingMessage && pendingConversationKey === (activeId ?? "new") && (
          <div className="ml-auto mt-8 max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-br-md border border-blue-300/10 bg-blue-500/10 px-4 py-3.5 text-sm leading-6 text-blue-50 sm:max-w-[78%] sm:px-5">
            {pendingMessage}
          </div>
        )}
        {isSending && pendingConversationKey === (activeId ?? "new") && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#101728] px-4 py-3 text-sm text-slate-300"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-500/15 text-blue-300">
              <LoaderCircle size={17} className="motion-safe:animate-spin motion-reduce:animate-none" />
            </span>
            <span>Nexa AI prépare sa réponse...</span>
            <span className="ml-auto flex gap-1" aria-hidden="true">
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:300ms]" />
            </span>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-2 shrink-0 rounded-2xl border border-white/10 bg-[#101728] p-2 shadow-2xl shadow-black/20 sm:mb-3 sm:p-3"
      >
        <label htmlFor="message" className="sr-only">
          Écrire un message à Nexa AI
        </label>
        <textarea
          id="message"
          rows="2"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          disabled={!user || isSending || isLoading}
          placeholder={
            !user
              ? "Connectez-vous pour écrire un message..."
              : !activeConversation || activeConversation.isDraft
                ? "Votre premier message créera une discussion..."
                : "Écrivez votre message..."
          }
          className="max-h-40 min-h-16 w-full resize-none bg-transparent px-3 py-2 text-sm leading-6 text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <div className="flex items-center justify-end px-1 pb-1">
          <button
            type="submit"
            aria-label="Envoyer le message"
            disabled={!user || !draft.trim() || isSending || isLoading}
            className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500 text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </form>
      <p className="mb-2 flex shrink-0 items-center justify-center gap-1.5 text-center text-[11px] text-slate-600">
        <Sparkles size={12} />
        Nexa AI peut faire des erreurs. Vérifiez les informations importantes.
      </p>
    </section>
  );
}

export default Conversation;
