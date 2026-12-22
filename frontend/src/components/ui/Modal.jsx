import { Sparkles, X } from "lucide-react";

function Modal({ children, id, title = "", subtitle = "", onClose }) {
  return (
    <dialog
      id={id}
      onClose={onClose}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      className="modal bg-black/60 backdrop-blur-sm"
    >
      <div className="modal-box relative w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#101728] p-6 text-white shadow-2xl shadow-black/50 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl"
        />
        <form method="dialog" className="absolute right-4 top-4 z-10">
          <button
            type="submit"
            aria-label="Fermer"
            className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            <X size={18} />
          </button>
        </form>

        <div className="relative">
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-blue-300/10 bg-blue-400/10 text-blue-300">
            <Sparkles size={21} />
          </div>
          <h3 id={`${id}-title`} className="text-2xl font-semibold tracking-tight">
            {title}
          </h3>
          <p id={`${id}-description`} className="mt-2 text-sm leading-6 text-slate-400">
            {subtitle}
          </p>
          <div className="mt-7">{children}</div>
        </div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button aria-label="Fermer la fenêtre">close</button>
      </form>
    </dialog>
  );
}

export default Modal;
