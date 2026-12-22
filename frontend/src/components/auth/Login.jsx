import { Lock, UserRound } from "lucide-react";
import TextInput from "../ui/forms/TextInput";
import Modal from "../ui/Modal";
import PrimaryButton from "../ui/PrimaryButton";
import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login, notify } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const user = await login({ username, password });
      document.getElementById("loginModal")?.close();
      setPassword("");
      notify(`Bienvenue, ${user.username} !`);
      navigate("/conversation");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Modal
        id="loginModal"
        title="Se connecter"
        subtitle="Se connecter à votre compte"
      >
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <TextInput
              icon={<UserRound size={20} />}
              id="login-username"
              label="Nom d'utilisateur"
              type="text"
              placeholder="Votre nom d'utilisateur"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
            <TextInput
              icon={<Lock size={20} />}
              id="login-password"
              label="Mot de passe"
              type="password"
              placeholder="********"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
          <PrimaryButton type="submit" disabled={isSubmitting} className="mt-6 w-full">
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </PrimaryButton>
        </form>

        <div className="my-6 h-px bg-white/[0.08]" />

        <p className="text-center text-sm text-slate-400">
          Pas encore de compte ?{" "}
          <button
            onClick={() => {
              document.getElementById("loginModal").close();
              document.getElementById("registerModal").showModal();
            }}
            className="font-semibold text-blue-300 transition hover:text-blue-200"
          >
            Créer un compte
          </button>
        </p>
      </Modal>
    </>
  );
}

export default Login;
