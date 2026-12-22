import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { useEffect } from "react";

function ToastViewport({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timeoutId = window.setTimeout(onDismiss, 4000);
    return () => window.clearTimeout(timeoutId);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.type === "error";
  const Icon = isError ? CircleAlert : CheckCircle2;

  return (
    <div className="fixed bottom-4 right-4 z-[100] w-[min(24rem,calc(100vw-2rem))] motion-safe:animate-soft-rise motion-reduce:animate-none">
      <div
        role={isError ? "alert" : "status"}
        aria-live={isError ? "assertive" : "polite"}
        className={`flex items-start gap-3 rounded-2xl border bg-[#101728] p-4 text-sm text-slate-100 shadow-2xl shadow-black/40 ${isError ? "border-red-300/20" : "border-blue-300/20"}`}
      >
        <Icon
          size={19}
          className={`mt-0.5 shrink-0 ${isError ? "text-red-300" : "text-emerald-300"}`}
        />
        <p className="min-w-0 flex-1 leading-6">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fermer la notification"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-white"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

export default ToastViewport;
