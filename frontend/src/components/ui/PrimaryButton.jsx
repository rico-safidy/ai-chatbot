function PrimaryButton({
  children,
  className = "",
  disabled = false,
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn h-12 min-h-12 rounded-xl border-0 bg-blue-500 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${className}`}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
