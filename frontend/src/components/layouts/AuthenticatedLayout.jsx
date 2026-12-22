import { CircleUserRound, LogOut, Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import ConversationSidebar from "../conversation/ConversationSidebar";
import { useAuth } from "../../context/useAuth";
import { api } from "../../services/api";
import logo from "../../../public/favicon.svg";

function AuthenticatedLayout() {
  const [conversationData, setConversationData] = useState({
    userId: null,
    items: [],
    error: "",
  });
  const [activeId, setActiveId] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState("checking");
  const { user, isReady, requestLogout } = useAuth();
  const conversations = useMemo(
    () => (conversationData.userId === user?.id ? conversationData.items : []),
    [conversationData.items, conversationData.userId, user?.id],
  );
  const conversationError =
    conversationData.userId === user?.id ? conversationData.error : "";
  const isLoadingConversations = Boolean(
    user && (!isReady || conversationData.userId !== user.id),
  );
  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeId),
    [activeId, conversations],
  );

  useEffect(() => {
    let isMounted = true;
    const checkApi = () => {
      api
        .health()
        .then(() => isMounted && setApiStatus("online"))
        .catch(() => isMounted && setApiStatus("offline"));
    };
    checkApi();
    const intervalId = window.setInterval(checkApi, 30_000);
    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!isReady || !user) return;

    let isMounted = true;
    api
      .conversations()
      .then((items) => {
        if (!isMounted) return;
        setConversationData({ userId: user.id, items, error: "" });
        setActiveId((currentId) =>
          items.some((item) => item.id === currentId)
            ? currentId
            : (items[0]?.id ?? null),
        );
      })
      .catch((error) => {
        if (isMounted) {
          setConversationData({
            userId: user.id,
            items: [],
            error: error.message,
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isReady, user]);

  const handleNewConversation = () => {
    if (!user) {
      setIsDrawerOpen(false);
      return;
    }

    const conversation = {
      id: `draft-${Date.now()}`,
      title: "Nouvelle discussion",
      isDraft: true,
    };
    setConversationData((current) => ({
      userId: user.id,
      items: [conversation, ...current.items.filter((item) => !item.isDraft)],
      error: "",
    }));
    setActiveId(conversation.id);
    setIsDrawerOpen(false);
  };

  const handleConversationUpsert = (conversation, replaceId = null) => {
    setConversationData((current) => ({
      userId: user.id,
      items: [
        conversation,
        ...current.items.filter(
          (item) => item.id !== conversation.id && item.id !== replaceId,
        ),
      ],
      error: "",
    }));
    setActiveId(conversation.id);
  };

  const handleSelectConversation = (conversationId) => {
    setActiveId(conversationId);
    setIsDrawerOpen(false);
  };

  const apiStatusLabel = {
    checking: "Vérification...",
    online: "Actif",
    offline: "Hors ligne",
  }[apiStatus];

  return (
    <div className="flex h-screen h-dvh flex-col overflow-hidden bg-[#080d1b] text-white">
      <header className="relative z-30 flex h-16 shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#080d1b]/90 px-4 backdrop-blur-xl sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsDrawerOpen((isOpen) => !isOpen)}
            aria-label={
              isDrawerOpen ? "Fermer les discussions" : "Ouvrir les discussions"
            }
            aria-expanded={isDrawerOpen}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:bg-white/[0.06] md:hidden"
          >
            {isDrawerOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold tracking-tight">Nexa AI</p>
              <p
                className={`flex items-center gap-1.5 text-xs ${apiStatus === "online" ? "text-emerald-300" : apiStatus === "offline" ? "text-amber-300" : "text-slate-400"}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${apiStatus === "online" ? "bg-emerald-400" : apiStatus === "offline" ? "bg-amber-400" : "bg-slate-500"}`}
                />
                {apiStatusLabel}
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.035] py-1.5 pl-1.5 pr-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-blue-300/10 bg-blue-500/20 text-xs font-semibold text-blue-100">
              {(user?.username?.[0] ?? "?").toUpperCase()}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-xs font-medium text-slate-200">
                {user?.username ?? "Non connecté"}
              </span>
              <span className="block max-w-40 truncate text-[11px] text-slate-500">
                {user?.email ?? "Profil"}
              </span>
            </span>
            <CircleUserRound size={16} className="text-slate-500 sm:hidden" />
          </div>
          {user && (
            <button
              type="button"
              onClick={requestLogout}
              aria-label="Se déconnecter"
              title="Se déconnecter"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:border-red-300/20 hover:bg-red-400/10 hover:text-red-200"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1">
        <ConversationSidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={handleSelectConversation}
          onNew={handleNewConversation}
          isLoading={isLoadingConversations || !isReady}
          error={conversationError}
          className="hidden md:block"
        />
        {isDrawerOpen && (
          <div className="absolute inset-0 z-20 flex bg-black/55 md:hidden">
            <ConversationSidebar
              conversations={conversations}
              activeId={activeId}
              onSelect={handleSelectConversation}
              onNew={handleNewConversation}
              isLoading={isLoadingConversations || !isReady}
              error={conversationError}
              className="w-[min(19rem,85vw)] border-r shadow-2xl shadow-black/40"
            />
            <button
              type="button"
              aria-label="Fermer les discussions"
              onClick={() => setIsDrawerOpen(false)}
              className="min-w-0 flex-1"
            />
          </div>
        )}
        <main className="min-h-0 min-w-0 flex-1 overflow-hidden">
          <Outlet
            context={{
              activeConversation,
              activeId,
              user,
              isReady,
              conversationError,
              onConversationUpsert: handleConversationUpsert,
            }}
          />
        </main>
      </div>
    </div>
  );
}

export default AuthenticatedLayout;
