import { Banknote, BadgeEuro, Clock3 } from "lucide-react";
import Image from "next/image";
import { PremiumButton } from "./PremiumButton";
import { Reveal } from "./Reveal";

const promises = [
  {
    title: "Estimation gratuite",
    body: "Analyse claire, argumentée et sans engagement.",
    icon: BadgeEuro
  },
  {
    title: "Paiement immédiat",
    body: "Transaction sécurisée après validation de la pièce.",
    icon: Banknote
  },
  {
    title: "Meilleurs prix garantis",
    body: "Positionnement marché précis, raretés incluses.",
    icon: Clock3
  }
];

export function TradeSection() {
  return (
    <section id="achat" className="section-shell" aria-labelledby="trade-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="premium-frame group">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.65rem] bg-black md:aspect-[4/3]">
              <Image
                src="/images/expertise-desk.png"
                alt="Expertise confidentielle de montre de luxe"
                fill
                sizes="(min-width: 1024px) 54vw, 100vw"
                className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.15),rgba(0,0,0,0.58))]" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow">Achat · Vente · Échange</span>
          <h2 id="trade-title" className="section-title mt-6">
            Une transaction rare mérite une exécution parfaite.
          </h2>
          <p className="mt-7 text-lg leading-8 text-white/62">
            DA VINCI WATCHES - PARIS accompagne collectionneurs et propriétaires dans l’achat,
            la vente et l’échange de montres et bijoux précieux, avec une approche directe,
            confidentielle et orientée valeur.
          </p>

          <div className="mt-10 space-y-4">
            {promises.map(({ title, body, icon: Icon }) => (
              <div
                key={title}
                className="flex gap-5 border-b border-white/10 pb-5 last:border-b-0"
              >
                <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-black">
                  <Icon size={17} strokeWidth={1.1} />
                </div>
                <div>
                  <h3 className="font-display text-3xl text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/58">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <PremiumButton href="https://bit.ly/DaVinciChat" target="_blank" rel="noreferrer" className="mt-10">
            Demander une estimation
          </PremiumButton>
        </Reveal>
      </div>
    </section>
  );
}
