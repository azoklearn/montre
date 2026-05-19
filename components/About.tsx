import Image from "next/image";
import { PremiumButton } from "./PremiumButton";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="apropos" className="section-shell" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal>
          <span className="eyebrow">Maison parisienne</span>
          <h2 id="about-title" className="section-title mt-6">
            L’élégance d’un salon privé, la rigueur d’un expert.
          </h2>
          <div className="mt-8 space-y-6 text-base leading-8 text-white/62">
            <p>
              DA VINCI WATCHES - PARIS est née d’une conviction simple : les montres et bijoux
              d’exception doivent être approchés avec autant de retenue que d’expertise.
            </p>
            <p>
              Au coeur du 8e arrondissement, la maison reçoit sur rendez-vous une clientèle de
              collectionneurs, investisseurs et passionnés recherchant des pièces emblématiques,
              rares ou immédiatement liquides.
            </p>
            <p>
              Chaque échange est construit autour de la transparence, de l’authenticité et d’un
              goût parisien pour le détail juste.
            </p>
          </div>
          <PremiumButton href="#contact" className="mt-10">
            Prendre rendez-vous
          </PremiumButton>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-[1.08fr_0.92fr]">
          <Reveal delay={0.08} className="md:pt-20">
            <div className="premium-frame group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-black">
                <Image
                  src="/images/showroom.png"
                  alt="Showroom privé DA VINCI WATCHES à Paris"
                  fill
                  sizes="(min-width: 768px) 38vw, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.5))]" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <div id="bijoux" className="premium-frame group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-black">
                <Image
                  src="/images/jewelry-diamonds.png"
                  alt="Bijoux diamants noir et blanc DA VINCI WATCHES - PARIS"
                  fill
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.58))]" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/56">Joaillerie</p>
                  <h3 className="mt-3 font-display text-4xl text-white">Diamants & pièces signées</h3>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
