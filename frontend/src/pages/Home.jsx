import { MessageCircle, Zap, RotateCcwClock } from "lucide-react";
import Hero from "../components/sections/Hero";
import PrimaryButton from "../components/ui/PrimaryButton";

const features = [
  {
    icon: <MessageCircle />,
    title: "Conversations intelligentes",
    description:
      "Échangez naturellement avec votre assistant IA et obtenez des réponses pertinentes.",
  },
  {
    icon: <Zap />,
    title: "Réponses rapides",
    description:
      "Obtenez rapidement des explications, des idées et de l'aide sur différents sujets.",
  },
  {
    icon: <RotateCcwClock />,
    title: "Historique des échanges",
    description:
      "Retrouvez vos conversations précédentes et reprenez-les à tout moment.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-[#080d1b] text-white">
      <Hero />

      <section
        id="features"
        className="relative overflow-hidden border-t border-white/6 px-4 py-20 sm:px-6 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90vw,56rem)] -translate-x-1/2 rounded-full bg-blue-500/6 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Découvrez Nexa AI
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
              Les outils essentiels pour mieux travailler et apprendre.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {features.map((feature, index) => (
              <article
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-white/5.5 sm:p-8"
                key={feature.title}
              >
                <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-500/[0.07] blur-2xl transition group-hover:bg-blue-400/12" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/10 bg-blue-400/10 text-blue-300">
                  {feature.icon}
                </div>
                <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="relative mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 left-7 h-px bg-linear-to-r from-blue-400/60 to-transparent transition-all duration-300 group-hover:w-3/4 ${index === 0 ? "w-1/3" : index === 1 ? "w-1/4" : "w-2/5"}`}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-4 pb-20 pt-8 sm:px-6 lg:pb-28">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-blue-300/15 bg-[#101a31] px-6 py-14 text-center shadow-2xl shadow-blue-950/20 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.2),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Prêt à découvrir Nexa AI ?
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Créez votre compte et commencez vos conversations.
            </p>
            <PrimaryButton
              onClick={() =>
                document.getElementById("registerModal").showModal()
              }
              className="mt-7 px-6"
            >
              Créer un compte
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
