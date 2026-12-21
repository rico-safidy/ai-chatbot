import { MoveRight } from "lucide-react";
import logo from "../../../public/favicon.svg";

function Hero() {
  return (
    <div className="bg-base-200 py-20 px-2 md:px-0 flex flex-col items-center justify-center space-y-8">
      <div className="badge badge-outline badge-primary text-xs flex items-center">
        <img src={logo} alt="Logo" className="w-3 h-3" />
        Votre assistant intelligentes
      </div>
      <div className="">
        <h1 className="text-4xl font-bold text-center">
          Une nouvelle façon de penser, créer et apprendre.
        </h1>
        <p className="text-lg text-base-content/60 text-center mt-4">
          Discutez avec Nexa AI, explorez vos idées et obtenez des réponses
          intelligentes en quelques secondes.
        </p>
      </div>
      <div className="flex justify-center mt-6">
        <button
          className="btn btn-primary"
          onClick={() => document.getElementById("registerModal").showModal()}
        >
          Commencez gratuitement
          <MoveRight />
        </button>
      </div>
    </div>
  );
}

export default Hero;
