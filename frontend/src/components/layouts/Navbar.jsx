import { LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import AppLogo from "../ui/AppLogo";

function Navbar() {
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

        <button
          className="btn h-10 min-h-10 rounded-xl border border-blue-300/20 bg-blue-500/10 px-3.5 text-sm font-medium text-blue-100 shadow-none transition hover:border-blue-300/35 hover:bg-blue-500/20 sm:px-4"
          onClick={() => document.getElementById("loginModal").showModal()}
        >
          <LogIn size={17} />
          <span>Se connecter</span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
