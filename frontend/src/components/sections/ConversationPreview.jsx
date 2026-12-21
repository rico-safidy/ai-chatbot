import { ArrowUp, MessageCircle, Sparkles } from "lucide-react";

function ConversationPreview() {
  return (
    <div className="hover-3d mt-16 w-full max-w-3xl sm:mt-20">
      <div
        className="card relative bg-[radial-gradient(circle_at_bottom_left,#ffffff04_35%,transparent_36%),radial-gradient(circle_at_top_right,#ffffff04_35%,transparent_36%)] bg-size-[4.95em_4.95em]"
        aria-hidden="true"
      >
        <div className="absolute -inset-5 rounded-4xl bg-linear-to-r from-blue-500/20 via-cyan-400/10 to-violet-500/20 blur-2xl" />
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101728]/95 text-left shadow-2xl shadow-black/40 ring-1 ring-white/4 sm:rounded-3xl">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500/15 text-blue-300">
                <Sparkles size={18} />
              </div>
              <div className="h-2 w-24 rounded-full bg-slate-500/50" />
            </div>
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
            </div>
          </div>

          <div className="space-y-7 px-5 py-7 sm:px-10 sm:py-9">
            <div className="ml-auto flex max-w-[75%] items-center gap-3 rounded-2xl rounded-br-md bg-blue-500/15 px-4 py-4">
              <span className="h-2 w-28 rounded-full bg-blue-200/50 sm:w-40" />
              <span className="h-2 w-12 rounded-full bg-blue-200/30" />
            </div>
            <div className="flex gap-3 sm:gap-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-400 to-violet-500 text-white shadow-lg shadow-blue-500/20">
                <MessageCircle size={17} />
              </div>
              <div className="min-w-0 flex-1 space-y-3 rounded-2xl rounded-tl-md border border-white/6 bg-white/[0.035] p-4 sm:p-5">
                <div className="h-2 w-11/12 rounded-full bg-slate-400/45" />
                <div className="h-2 w-full rounded-full bg-slate-400/30" />
                <div className="h-2 w-4/5 rounded-full bg-slate-400/30" />
                <div className="flex gap-2 pt-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:300ms]" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0b1220] px-4 py-3.5">
              <div className="h-2 w-36 rounded-full bg-slate-500/30 sm:w-52" />
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-500 text-white">
                <ArrowUp size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
}

export default ConversationPreview;
