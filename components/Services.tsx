import { BadgeCheck, Gem, LockKeyhole, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    title: "Authenticité",
    body: "Contrôle minutieux des références, mouvements, numéros et finitions avant toute transaction.",
    icon: BadgeCheck
  },
  {
    title: "Expertise",
    body: "Lecture précise du marché, estimation confidentielle et sélection calibrée pour pièces rares.",
    icon: Gem
  },
  {
    title: "Confidentialité",
    body: "Rendez-vous privés, échanges discrets et accompagnement personnalisé à Paris.",
    icon: LockKeyhole
  },
  {
    title: "Excellence",
    body: "Une exigence de maison : rapidité, tenue, conseil et expérience client irréprochable.",
    icon: Sparkles
  }
];

export function Services() {
  return (
    <section className="section-shell" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Services privés</span>
          <h2 id="services-title" className="section-title mt-6">
            Une maison pensée pour les pièces d’exception.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map(({ title, body, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="premium-card group min-h-[310px]">
                <div className="premium-card-core flex h-full flex-col justify-between p-7">
                  <div>
                    <div className="flex size-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.045] text-white transition-all duration-700 ease-premium group-hover:border-white/30 group-hover:bg-white group-hover:text-black">
                      <Icon size={20} strokeWidth={1} />
                    </div>
                    <h3 className="mt-8 font-display text-4xl text-white">{title}</h3>
                    <p className="mt-5 text-sm leading-7 text-white/58">{body}</p>
                  </div>
                  <div className="mt-9 h-px overflow-hidden bg-white/10">
                    <div className="h-full w-full -translate-x-full bg-white transition-transform duration-1000 ease-premium group-hover:translate-x-0" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
