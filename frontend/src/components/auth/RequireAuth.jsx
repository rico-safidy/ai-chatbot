import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function RequireAuth({ children }) {
  const { user, isReady } = useAuth();

  if (!isReady) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#080d1b] text-sm text-slate-400">
        Vérification de la session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace state={{ requireLogin: true }} />;
  }

  return children;
}

export default RequireAuth;
