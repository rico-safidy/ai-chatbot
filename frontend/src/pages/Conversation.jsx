import {
  ArrowUp,
  Bot,
  Copy,
  MessageSquare,
  Paperclip,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { useOutletContext } from "react-router-dom";

function Conversation() {
  const { activeConversation, activeId } = useOutletContext();
  const messagesRef = useRef(null);

  useEffect(() => {
    const messagesElement = messagesRef.current;
    if (messagesElement) {
      messagesElement.scrollTop = messagesElement.scrollHeight;
    }
  }, [activeId]);

  return (
    <section className="mx-auto flex h-full min-h-0 w-full max-w-4xl flex-col px-4 sm:px-8">
      <div
        ref={messagesRef}
        className="hide-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain py-2 sm:py-4"
      >
        {!activeConversation ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-300/10 bg-blue-400/10 text-blue-300">
              <MessageSquare size={23} />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-slate-200">
              Aucune discussion sélectionnée
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Créez une nouvelle discussion pour commencer à échanger avec Nexa AI.
            </p>
          </div>
        ) : (
        <div className="space-y-8">
          <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-md border border-blue-300/10 bg-blue-500/10 px-4 py-3.5 text-sm leading-6 text-blue-50 sm:max-w-[78%] sm:px-5">
            Aide-moi à organiser mes idées et à construire un plan clair pour
            mon projet.
          </div>

          <article className="flex gap-3 sm:gap-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-400 to-violet-500 text-white shadow-lg shadow-blue-500/15">
              <Bot size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                Nexa AI
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span className="text-xs font-normal text-slate-500">Actif</span>
              </div>
              <div className="rounded-2xl rounded-tl-md border border-white/[0.07] bg-[#101728] p-4 text-sm leading-7 text-slate-300 sm:p-5">
                <p>
                  Bien sûr. Nous pouvons commencer par définir l’objectif de ton
                  projet, puis découper le travail en étapes simples et
                  prioritaires.
                </p>
                <p className="mt-4">
                  Partage les grandes lignes de ton idée et je t’aiderai à
                  structurer la suite.
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    aria-label="Copier la réponse"
                    className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200"
                  >
                    <Copy size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Aimer la réponse"
                    className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200"
                  >
                    <ThumbsUp size={15} />
                  </button>
                </div>
              </div>
            </div>
          </article>
          <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-md border border-blue-300/10 bg-blue-500/10 px-4 py-3.5 text-sm leading-6 text-blue-50 sm:max-w-[78%] sm:px-5">
            Aide-moi à organiser mes idées et à construire un plan clair pour
            mon projet.
          </div>

          <article className="flex gap-3 sm:gap-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-400 to-violet-500 text-white shadow-lg shadow-blue-500/15">
              <Bot size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                Nexa AI
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span className="text-xs font-normal text-slate-500">Actif</span>
              </div>
              <div className="rounded-2xl rounded-tl-md border border-white/[0.07] bg-[#101728] p-4 text-sm leading-7 text-slate-300 sm:p-5">
                <p>
                  Bien sûr. Nous pouvons commencer par définir l’objectif de ton
                  projet, puis découper le travail en étapes simples et
                  prioritaires.
                </p>
                <p className="mt-4">
                  Partage les grandes lignes de ton idée et je t’aiderai à
                  structurer la suite.
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    aria-label="Copier la réponse"
                    className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200"
                  >
                    <Copy size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Aimer la réponse"
                    className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200"
                  >
                    <ThumbsUp size={15} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
        )}
      </div>

      <form className="mb-2 shrink-0 rounded-2xl border border-white/10 bg-[#101728] p-2 shadow-2xl shadow-black/20 sm:mb-3 sm:p-3">
        <label htmlFor="message" className="sr-only">
          Écrire un message à Nexa AI
        </label>
        <textarea
          id="message"
          rows="2"
          placeholder="Écrivez votre message..."
          className="max-h-40 min-h-16 w-full resize-none bg-transparent px-3 py-2 text-sm leading-6 text-white outline-none placeholder:text-slate-500"
        />
        <div className="flex items-center justify-between px-1 pb-1">
          <button
            type="button"
            aria-label="Joindre un fichier"
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200"
          >
            <Paperclip size={17} />
          </button>
          <button
            type="button"
            aria-label="Envoyer le message"
            className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500 text-white shadow-md shadow-blue-500/20 transition hover:bg-blue-400"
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
