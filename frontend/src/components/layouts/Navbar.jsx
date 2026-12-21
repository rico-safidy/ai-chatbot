import { Link } from "react-router-dom";
import AppLogo from "../ui/AppLogo";
import { LogIn } from "lucide-react";

function Navbar() {
  return (
    <div className="navbar bg-base-100 border-b border-base-300 px-2 md:px-6">
      <div className="flex justify-between items-center w-7xl mx-auto">
        <Link to="/">
          <AppLogo />
        </Link>

        <div className="flex-none gap-3">
          <button
            className="btn btn-primary"
            onClick={() => document.getElementById("loginModal").showModal()}
          >
            <LogIn size={18} />
            Se connecter
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
