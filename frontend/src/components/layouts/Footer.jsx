import AppLogo from "../ui/AppLogo";

function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#080d1b] px-4 py-6 text-slate-300 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <AppLogo />
        <p className="text-center text-xs text-slate-500 sm:text-right sm:text-sm">
          &copy; {new Date().getFullYear()} Nexa AI - Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
