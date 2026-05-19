"use client";

import { ArrowUpRight, CheckCircle2, Instagram, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { FormEvent, useState } from "react";
import { business } from "@/data/business";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section-shell pb-16" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Contact privé</span>
          <h2 id="contact-title" className="section-title mt-6">
            Un rendez-vous, une estimation, une pièce à proposer.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal delay={0.08}>
            <div className="premium-card h-full">
              <div className="premium-card-core flex h-full flex-col p-6 md:p-8">
                <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-[1.35rem] bg-steel-900">
                  <iframe
                    title={`${business.displayName}, ${business.address}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`}
                    className="absolute inset-0 h-full w-full grayscale invert"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="pointer-events-none absolute inset-0 border border-white/10" />
                </div>

                <div className="mt-8 space-y-5">
                  <div className="flex gap-4">
                    <MapPin className="mt-1 shrink-0 text-white" size={19} strokeWidth={1.1} />
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-white/46">Adresse</p>
                      <p className="mt-2 text-white">{business.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-[1.1rem] border border-white/10 bg-white/[0.035] p-4">
                    <div className="flex size-10 items-center justify-center rounded-full bg-white text-black">
                      <Star size={16} strokeWidth={1.1} className="fill-black" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-white/46">Avis clients</p>
                      <p className="mt-1 font-display text-3xl text-white">
                        {business.rating} <span className="font-sans text-sm text-white/50">({business.reviewCount}) avis</span>
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { label: "WhatsApp", icon: MessageCircle, href: "https://bit.ly/DaVinciChat" },
                      { label: "Téléphone", icon: Phone, href: "https://bit.ly/DaVinciChat" },
                      { label: "Instagram", icon: Instagram, href: "https://bit.ly/DaVinciChat" }
                    ].map(({ label, icon: Icon, href }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-3 text-[10px] uppercase tracking-[0.22em] text-white/68 transition-all duration-700 ease-premium hover:bg-white hover:text-black"
                      >
                        <Icon size={14} strokeWidth={1.1} />
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <form onSubmit={onSubmit} className="premium-card h-full">
              <div className="premium-card-core p-6 md:p-8">
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="field">
                    <span>Nom</span>
                    <input name="name" type="text" placeholder="Votre nom" required />
                  </label>
                  <label className="field">
                    <span>Téléphone</span>
                    <input name="phone" type="tel" placeholder="+33" required />
                  </label>
                  <label className="field md:col-span-2">
                    <span>Email</span>
                    <input name="email" type="email" placeholder="vous@email.com" required />
                  </label>
                  <label className="field md:col-span-2">
                    <span>Message</span>
                    <textarea
                      name="message"
                      placeholder="Décrivez la montre, le bijou ou le rendez-vous souhaité."
                      rows={7}
                      required
                    />
                  </label>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="group inline-flex items-center gap-4 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-black transition-all duration-700 ease-premium hover:bg-steel-100 active:scale-[0.98]">
                    <span>Envoyer</span>
                    <span className="flex size-8 items-center justify-center rounded-full bg-black text-white transition-all duration-700 ease-premium group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <ArrowUpRight size={15} strokeWidth={1.2} />
                    </span>
                  </button>
                  {sent ? (
                    <p className="inline-flex items-center gap-2 text-sm text-white/70">
                      <CheckCircle2 size={17} strokeWidth={1.1} />
                      Demande prête. Contactez-nous via WhatsApp pour finaliser.
                    </p>
                  ) : (
                    <p className="text-sm leading-6 text-white/46">
                      Réponse discrète et prioritaire pour toute demande horlogère ou joaillière.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
