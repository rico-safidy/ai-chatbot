import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../ui/Modal";
import PrimaryButton from "../ui/PrimaryButton";

function LogoutConfirmation({ isOpen, onCancel, onConfirm }) {
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = document.getElementById("logoutConfirmModal");
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const handleConfirm = () => {
    onConfirm();
    navigate("/");
  };

  return (
    <Modal
      id="logoutConfirmModal"
      title="Confirmer la déconnexion"
      subtitle="Voulez-vous vraiment vous déconnecter de votre compte ?"
      onClose={onCancel}
    >
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => {
            document.getElementById("logoutConfirmModal")?.close();
            onCancel();
          }}
          className="btn h-11 min-h-11 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-slate-200 shadow-none transition hover:bg-white/[0.08]"
        >
          Annuler
        </button>
        <PrimaryButton
          onClick={handleConfirm}
          className="h-11 min-h-11 bg-red-500 px-5 shadow-red-500/15 hover:bg-red-400"
        >
          Se déconnecter
        </PrimaryButton>
      </div>
    </Modal>
  );
}

export default LogoutConfirmation;
