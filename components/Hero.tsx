"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { business } from "@/data/business";
import { PremiumButton } from "./PremiumButton";

gsap.registerPlugin(ScrollTrigger);

const contactLinks = [
  {
    label: "WhatsApp",
    href: "https://bit.ly/DaVinciChat",
    icon: MessageCircle
  },
  {
    label: "Téléphone",
    href: "#contact",
    icon: Phone
  },
  {
    label: "Instagram",
    href: "#contact",
    icon: Instagram
  }
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.02, yPercent: 0 },
        { scale: 1.1, duration: 6.5, ease: "power3.out" }
      );

      gsap.to(imageRef.current, {
        yPercent: 10,
        scale: 1.16,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.9
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative isolate flex min-h-[100dvh] overflow-hidden bg-black"
    >
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/hero-watch.png"
          alt="Montre de luxe argentée DA VINCI WATCHES - PARIS"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_50%]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.74)_35%,rgba(0,0,0,0.2)_70%,rgba(0,0,0,0.62)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 opacity-[0.14] hero-grid" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-12 pt-36 md:px-8 md:pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 42, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 1.05, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-4xl"
        >
          <span className="eyebrow">Haute horlogerie privée · Paris 8</span>
          <h1 className="mt-7 max-w-4xl font-display text-6xl font-medium leading-[0.88] text-white md:text-8xl lg:text-9xl">
            L’EXCELLENCE À CHAQUE INSTANT
          </h1>
          <div className="mt-8 grid max-w-2xl gap-3 text-sm uppercase tracking-[0.28em] text-white/72 md:grid-cols-2">
            <p>Achat / Vente / Échange</p>
            <p>Buy / Sell / Trade</p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PremiumButton href="/#montres">
              Voir les montres
            </PremiumButton>
            <PremiumButton href="https://bit.ly/DaVinciChat" target="_blank" rel="noreferrer" variant="dark">
              TÉL / CLIQUEZ ICI
            </PremiumButton>
            <a
              href="https://bit.ly/DaVinciChat"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-white/68 transition-colors duration-700 ease-premium hover:text-white"
            >
              bit.ly/DaVinciChat
              <span className="h-px w-14 bg-white/30 transition-all duration-700 ease-premium group-hover:w-20 group-hover:bg-white" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.28, ease: [0.32, 0.72, 0, 1] }}
          className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex max-w-xl items-start gap-3 text-sm text-white/70">
            <MapPin className="mt-0.5 shrink-0" size={18} strokeWidth={1.1} />
            <span>{business.address}</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.045] px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white/72">
            <Star size={14} strokeWidth={1.1} className="fill-white text-white" />
            <span>{business.rating}</span>
            <span className="text-white/42">({business.reviewCount}) avis</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {contactLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.045] px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white/72 transition-all duration-700 ease-premium hover:border-white/28 hover:bg-white/10 hover:text-white"
              >
                <Icon size={15} strokeWidth={1.1} />
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
