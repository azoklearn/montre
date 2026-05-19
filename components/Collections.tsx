"use client";

import { ArrowLeft, ArrowRight, BadgeCheck, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { products, formatPrice } from "@/data/products";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { AddToCartButton } from "./AddToCartButton";
import { Reveal } from "./Reveal";

const conversionPoints = [
  { label: "Disponibilité vérifiée", icon: BadgeCheck },
  { label: "Paiement sécurisé", icon: ShieldCheck },
  { label: "Réponse prioritaire", icon: Clock3 },
  { label: "Pièces authentifiées", icon: Sparkles }
];

export function Collections() {
  return (
    <section id="montres" className="section-shell overflow-hidden" aria-labelledby="collections-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">Sélection horlogère</span>
            <h2 id="collections-title" className="section-title mt-6">
              Montres disponibles, prêtes à réserver.
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/58">
              Ajoutez une pièce au panier pour préparer une demande privée. Notre équipe confirme
              disponibilité, état exact et rendez-vous en boutique avant transaction.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex items-center gap-3">
            <button className="swiper-prev nav-button" type="button" aria-label="Montre précédente">
              <ArrowLeft size={18} strokeWidth={1.1} />
            </button>
            <button className="swiper-next nav-button" type="button" aria-label="Montre suivante">
              <ArrowRight size={18} strokeWidth={1.1} />
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {conversionPoints.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-white/62">
                <Icon size={15} strokeWidth={1.1} className="text-white" />
                {label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.12} className="mt-14">
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          className="collection-swiper"
          slidesPerView={1.08}
          spaceBetween={18}
          loop
          speed={950}
          autoplay={{ delay: 3400, disableOnInteraction: false }}
          navigation={{ nextEl: ".swiper-next", prevEl: ".swiper-prev" }}
          pagination={{ clickable: true }}
          breakpoints={{
            760: { slidesPerView: 2.08, spaceBetween: 22 },
            1180: { slidesPerView: 3.2, spaceBetween: 26 }
          }}
        >
          {products.map((watch, index) => (
            <SwiperSlide key={watch.name}>
              <article className="collection-card group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-black">
                  <Link href={`/montres/${watch.slug}`} aria-label={`Voir ${watch.name}`}>
                    <Image
                      src={watch.image}
                      alt={`${watch.name} disponible chez DA VINCI WATCHES - PARIS`}
                      fill
                      sizes="(min-width: 1180px) 32vw, (min-width: 760px) 48vw, 92vw"
                      className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.08]"
                      priority={index === 0}
                    />
                  </Link>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.08)_48%,rgba(0,0,0,0.82)_100%)]" />
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/55">{watch.availability}</p>
                    <h3 className="mt-3 font-display text-4xl text-white">{watch.name}</h3>
                    <p className="mt-3 text-sm text-white/62">{watch.note}</p>
                    <div className="mt-4 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-white/38">Prix</p>
                        <p className="mt-1 font-display text-3xl text-white">{formatPrice(watch.price)}</p>
                      </div>
                      <Link
                        href={`/montres/${watch.slug}`}
                        className="rounded-full border border-white/16 bg-white/8 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition-all duration-700 ease-premium hover:bg-white hover:text-black"
                      >
                        Voir
                      </Link>
                    </div>
                    <AddToCartButton slug={watch.slug} label="Réserver" className="mt-4 w-full" />
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
}
