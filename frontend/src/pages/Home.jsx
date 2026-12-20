import { MessageCircle, Zap, RotateCcwClock } from "lucide-react";
import Hero from "../components/layouts/Hero";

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
    <>
      <div className="min-h-screen">
        <main>
          <Hero />

          <section id="features" className="max-w-6xl mx-auto px-2 py-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-base-content">
                Découvrez Nexa AI
              </h2>
              <p className="text-base-content/60 mt-3">
                Les outils essentiels pour mieux travailler et apprendre.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div className="card bg-base-200" key={feature.title}>
                  <div className="card-body items-center text-center">
                    <div className="text-primary">{feature.icon}</div>
                    <h2 className="card-title">{feature.title}</h2>
                    <p className="text-base-content/60">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-5xl mx-auto px-2 pb-20">
            <div className="bg-primary text-primary-content rounded-2xl p-10 text-center">
              <h2 className="text-3xl font-bold">Prêt à découvrir Nexa AI ?</h2>
              <p className="mt-4 opacity-90">
                Créez votre compte et commencez vos conversations.
              </p>
              <a
                href="/register"
                className="btn bg-white text-primary border-none mt-6"
              >
                Créer un compte
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default Home;
