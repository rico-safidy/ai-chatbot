import { MessageSquare, Plus } from "lucide-react";
import logo from "../../../public/favicon.svg";

function ConversationSidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  isLoading = false,
  error = "",
  className = "",
}) {
  return (
    <aside
      className={`flex h-full min-h-0 flex-col overflow-hidden border-white/[0.07] bg-[#0b1220] md:h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-4rem)] md:w-72 md:shrink-0 md:border-r ${className}`}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-5 md:pt-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
          <MessageSquare size={16} />
          Discussions
        </div>
        <button
          type="button"
          onClick={onNew}
          aria-label="Nouvelle discussion"
          className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-300/30 hover:bg-blue-400/10 hover:text-blue-200"
        >
          <Plus size={17} />
        </button>
      </div>

      <div className="hide-scrollbar min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-3 pb-3 md:py-3">
        {error ? (
          <p
            role="alert"
            className="m-2 rounded-xl border border-red-400/15 bg-red-400/[0.06] p-3 text-xs leading-5 text-red-200"
          >
            {error}
          </p>
        ) : isLoading ? (
          <p className="px-3 py-4 text-xs text-slate-500">
            Chargement des discussions...
          </p>
        ) : conversations.length === 0 ? (
          <div className="mx-1 mt-3 rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-5 text-center">
            <div className="mx-auto grid h-9 w-9 place-items-center rounded-xl bg-blue-400/10 text-blue-300/70">
              <MessageSquare size={16} />
            </div>
            <p className="mt-3 text-xs font-medium text-slate-300">
              Aucune discussion
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Vos discussions apparaîtront ici.
            </p>
          </div>
        ) : (
          conversations.map((conversation) => {
            const isActive = conversation.id === activeId;

            return (
              <button
                key={conversation.id}
                type="button"
                onClick={() => onSelect(conversation.id)}
                aria-current={isActive ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition duration-200 cursor-pointer ${
                  isActive
                    ? "border-blue-400/20 bg-blue-500/10 text-blue-100"
                    : "border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                    isActive
                      ? "bg-blue-400/15 text-blue-300"
                      : "bg-white/[0.04] text-slate-500"
                  }`}
                >
                  <img src={logo} alt="" className="h-5 w-5" />
                </span>
                <span className="truncate text-sm">{conversation.title}</span>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

export default ConversationSidebar;
