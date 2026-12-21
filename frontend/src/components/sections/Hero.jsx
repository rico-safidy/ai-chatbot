import { MoveRight } from "lucide-react";
import logo from "../../../public/favicon.svg";
import PrimaryButton from "../ui/PrimaryButton";
import ConversationPreview from "./ConversationPreview";

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080d1b] px-4 pb-20 pt-20 text-white sm:px-6 sm:pt-24 lg:pb-28 lg:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 -top-72 h-152 w-152 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-violet-600/15 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] bg-size:[28px_28px] opacity-30" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3.5 py-2 text-xs font-medium tracking-wide text-blue-100 shadow-lg shadow-blue-950/20 backdrop-blur">
          <img src={logo} alt="Logo" className="h-4 w-4" />
          Votre assistant intelligentes
        </div>

        <h1 className="mt-8 max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Une nouvelle façon de penser, créer et apprendre.
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
          Discutez avec Nexa AI, explorez vos idées et obtenez des réponses
          intelligentes en quelques secondes.
        </p>

        <PrimaryButton
          className="mt-8 px-6"
          onClick={() => document.getElementById("registerModal").showModal()}
        >
          Commencez gratuitement
          <MoveRight size={18} />
        </PrimaryButton>

        <ConversationPreview />
      </div>
    </section>
  );
}

export default Hero;
