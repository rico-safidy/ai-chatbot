function Modal({ children, id, title = "", subtitle = "" }) {
  return (
    <dialog id={id} className="modal">
      <div className="modal-box">
        <h3 className="font-bold text-2xl text-center">{title}</h3>
        <p className="text-base-content/70 mt-3">{subtitle}</p>

        {children}
      </div>

      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

export default Modal;
