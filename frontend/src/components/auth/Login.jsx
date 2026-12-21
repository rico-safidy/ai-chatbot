import { Lock, Mail } from "lucide-react";
import TextInput from "../ui/forms/TextInput";
import Modal from "../ui/Modal";

function Login() {
  return (
    <>
      <Modal
        id="loginModal"
        title="Se connecter"
        subtitle="Se connecter à votre compte"
      >
        <form>
          <div className="mt-3">
            <TextInput
              icon={<Mail size={20} />}
              id="login-email"
              label="Email"
              type="email"
              placeholder="example@mail.com"
            />
          </div>
          <div className="my-3">
            <TextInput
              icon={<Lock size={20} />}
              id="login-password"
              label="Mot de passe"
              type="password"
              placeholder="********"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full mt-4">
            Se connecter
          </button>
        </form>

        <div className="divider"></div>

        <p className="text-sm text-base-content/70 mt-4 text-center">
          Pas encore de compte ?{" "}
          <button
            onClick={() => {
              document.getElementById("loginModal").close();
              document.getElementById("registerModal").showModal();
            }}
            className="text-primary font-semibold cursor-pointer"
          >
            Créer un compte
          </button>
        </p>
      </Modal>
    </>
  );
}

export default Login;
