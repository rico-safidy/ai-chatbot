import { Lock, Mail } from "lucide-react";
import TextInput from "../ui/forms/TextInput";
import Modal from "../ui/Modal";
import PrimaryButton from "../ui/PrimaryButton";

function Register() {
  return (
    <>
      <Modal
        id="registerModal"
        title="Créer un compte"
        subtitle="Créer un nouveau compte"
      >
        <form>
          <div className="space-y-4">
            <TextInput
              icon={<Mail size={20} />}
              id="register-email"
              label="Email"
              type="email"
              placeholder="example@mail.com"
            />
            <TextInput
              icon={<Lock size={20} />}
              id="register-password"
              label="Mot de passe"
              type="password"
              placeholder="********"
            />
            <TextInput
              icon={<Lock size={20} />}
              id="register-confirmPassword"
              label="Confirmer le mot de passe"
              type="password"
              placeholder="********"
            />
          </div>
          <PrimaryButton type="submit" className="mt-6 w-full">
            Créer un compte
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
