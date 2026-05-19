"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef } from "react";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

export function Prestige() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        scale: 1.14,
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate min-h-[92dvh] overflow-hidden bg-black" aria-labelledby="prestige-title">
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/images/mechanical-prestige.png"
          alt="Détail mécanique horloger cinématique"
          fill
          sizes="100vw"
          className="object-cover opacity-[0.78]"
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.09),transparent_26%),linear-gradient(90deg,rgba(0,0,0,0.88),rgba(0,0,0,0.28),rgba(0,0,0,0.9))]" />
      <div className="absolute left-[8%] top-[18%] h-72 w-72 rounded-full border border-white/10 animate-ringSpin" />
      <div className="absolute right-[12%] top-[26%] h-96 w-96 rounded-full border border-white/8 animate-[ringSpin_42s_linear_infinite_reverse]" />
      <div className="smoke-layer smoke-one" />
      <div className="smoke-layer smoke-two" />
      <div className="particle-field" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, index) => (
          <span
            key={index}
            style={
              {
                "--i": index,
                "--x": `${(index * 37) % 100}%`,
                "--y": `${(index * 19) % 100}%`
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[92dvh] max-w-7xl items-center px-5 md:px-8">
        <Reveal className="max-w-4xl">
          <span className="eyebrow">Prestige mécanique</span>
          <h2 id="prestige-title" className="mt-8 font-display text-6xl font-medium leading-[0.92] text-white md:text-8xl">
            Le temps devient un art.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/62">
            Reflets, calibres, silence du mouvement : chaque pièce est présentée avec la lenteur
            et la précision qu’elle mérite.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
