import { Lock, Mail } from "lucide-react";
import TextInput from "../ui/forms/TextInput";
import Modal from "../ui/Modal";
import PrimaryButton from "../ui/PrimaryButton";

function Login() {
  return (
    <>
      <Modal
        id="loginModal"
        title="Se connecter"
        subtitle="Se connecter à votre compte"
      >
        <form>
          <div className="space-y-4">
            <TextInput
              icon={<Mail size={20} />}
              id="login-email"
              label="Email"
              type="email"
              placeholder="example@mail.com"
            />
            <TextInput
              icon={<Lock size={20} />}
              id="login-password"
              label="Mot de passe"
              type="password"
              placeholder="********"
            />
          </div>
          <PrimaryButton type="submit" className="mt-6 w-full">
            Se connecter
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
