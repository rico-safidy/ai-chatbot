import { Lock, Mail } from "lucide-react";
import TextInput from "../ui/forms/TextInput";
import Modal from "../ui/Modal";

function Register() {
  return (
    <>
      <Modal
        id="registerModal"
        title="Créer un compte"
        subtitle="Créer un nouveau compte"
      >
        <form>
          <div className="mt-3">
            <TextInput
              icon={<Mail size={20} />}
              id="register-email"
              label="Email"
              type="email"
              placeholder="example@mail.com"
            />
          </div>
          <div className="my-3">
            <TextInput
              icon={<Lock size={20} />}
              id="register-password"
              label="Mot de passe"
              type="password"
              placeholder="********"
            />
          </div>
          <div className="my-3">
            <TextInput
              icon={<Lock size={20} />}
              id="register-confirmPassword"
              label="Confirmer le mot de passe"
              type="password"
              placeholder="********"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full mt-4">
            Créer un compte
          </button>
        </form>

        <div className="divider"></div>

        <p className="text-sm text-base-content/70 mt-4 text-center">
          Vous avez déjà un compte ?{" "}
          <button
            onClick={() => {
              document.getElementById("registerModal").close();
              document.getElementById("loginModal").showModal();
            }}
            className="text-primary font-semibold cursor-pointer"
          >
            Se connecter
          </button>
        </p>
      </Modal>
    </>
  );
}

export default Register;
