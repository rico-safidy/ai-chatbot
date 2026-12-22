import { LogIn, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import AppLogo from "../ui/AppLogo";
import { useAuth } from "../../context/useAuth";

function Navbar() {
  const { user, isReady, requestLogout } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#080d1b] px-4 text-white shadow-lg shadow-black/5 backdrop-blur-xl sm:px-6">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between sm:h-18"
      >
        <Link
          to="/"
          aria-label="Nexa AI, accueil"
          className="rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        >
          <AppLogo />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <Link
              to="/conversation"
              className="btn h-10 min-h-10 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm font-medium text-slate-200 shadow-none transition hover:border-blue-300/25 hover:bg-blue-500/10 hover:text-blue-100 sm:px-4"
            >
              <MessageCircle size={17} />
              <span>Conversation</span>
            </Link>
          ) : (
            <button
              type="button"
              disabled={!isReady}
              onClick={() => document.getElementById("loginModal")?.showModal()}
              className="btn h-10 min-h-10 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm font-medium text-slate-200 shadow-none transition hover:border-blue-300/25 hover:bg-blue-500/10 hover:text-blue-100 disabled:opacity-50 sm:px-4"
            >
              <MessageCircle size={17} />
              <span>Conversation</span>
            </button>
          )}
          {user ? (
            <button
              type="button"
              className="btn h-10 min-h-10 rounded-xl border border-blue-300/20 bg-blue-500/10 px-3.5 text-sm font-medium text-blue-100 shadow-none transition hover:border-blue-300/35 hover:bg-blue-500/20 sm:px-4"
              onClick={requestLogout}
            >
              <LogIn size={17} />
              <span>Se déconnecter</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn h-10 min-h-10 rounded-xl border border-blue-300/20 bg-blue-500/10 px-3.5 text-sm font-medium text-blue-100 shadow-none transition hover:border-blue-300/35 hover:bg-blue-500/20 sm:px-4"
              onClick={() => document.getElementById("loginModal")?.showModal()}
            >
              <LogIn size={17} />
              <span>Se connecter</span>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
