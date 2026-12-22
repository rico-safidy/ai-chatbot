import { Lock, Mail, UserRound } from "lucide-react";
import TextInput from "../ui/forms/TextInput";
import Modal from "../ui/Modal";
import PrimaryButton from "../ui/PrimaryButton";
import { useState } from "react";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

function Register() {
  const { register, notify } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const user = await register({ username, email, password, password2 });
      document.getElementById("registerModal")?.close();
      setPassword("");
      setPassword2("");
      notify(`Compte créé. Bienvenue, ${user.username} !`);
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
        id="registerModal"
        title="Créer un compte"
        subtitle="Créer un nouveau compte"
      >
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <TextInput
              icon={<UserRound size={20} />}
              id="register-username"
              label="Nom d'utilisateur"
              placeholder="Votre nom d'utilisateur"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
            <TextInput
              icon={<Mail size={20} />}
              id="register-email"
              label="Email"
              type="email"
              placeholder="example@mail.com"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <TextInput
              icon={<Lock size={20} />}
              id="register-password"
              label="Mot de passe"
              type="password"
              placeholder="********"
              autoComplete="new-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <TextInput
              icon={<Lock size={20} />}
              id="register-password2"
              label="Confirmer le mot de passe"
              type="password"
              placeholder="********"
              autoComplete="new-password"
              required
              value={password2}
              onChange={(event) => setPassword2(event.target.value)}
            />
          </div>
          {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
          <PrimaryButton type="submit" disabled={isSubmitting} className="mt-6 w-full">
            {isSubmitting ? "Création du compte..." : "Créer un compte"}
          </PrimaryButton>
        </form>

        <div className="my-6 h-px bg-white/[0.08]" />

        <p className="text-center text-sm text-slate-400">
          Vous avez déjà un compte ?{" "}
          <button
            onClick={() => {
              document.getElementById("registerModal").close();
              document.getElementById("loginModal").showModal();
            }}
            className="font-semibold text-blue-300 transition hover:text-blue-200"
          >
            Se connecter
          </button>
        </p>
      </Modal>
    </>
  );
}

export default Register;
