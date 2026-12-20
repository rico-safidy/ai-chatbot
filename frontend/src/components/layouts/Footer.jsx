import AppLogo from "../ui/AppLogo";

function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-black/90 text-neutral-content p-4">
      <AppLogo />
      <p className="text-neutral-content/70">
        &copy; {new Date().getFullYear()} Nexa AI - Tous droits réservés.
      </p>
    </footer>
  );
}

export default Footer;
