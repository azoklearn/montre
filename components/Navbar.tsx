"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Instagram, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { Logo } from "./Logo";

const navItems = [
  ["Accueil", "/#accueil"],
  ["Achat", "/#achat"],
  ["Vente", "/#achat"],
  ["Échange", "/#achat"],
  ["Montres", "/#montres"],
  ["Bijoux", "/#bijoux"],
  ["À propos", "/#apropos"],
  ["Contact", "/#contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8 md:pt-6">
        <motion.nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-700 ease-premium md:px-5 ${
            scrolled
              ? "border-white/12 bg-black/88 shadow-[0_18px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
              : "border-white/10 bg-black/24 backdrop-blur-xl"
          }`}
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        >
          <Logo className="h-9 w-auto md:h-11" priority />

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/72 transition-colors duration-500 ease-premium hover:text-white"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="https://bit.ly/DaVinciChat"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp DA VINCI WATCHES"
              className="nav-icon"
            >
              <MessageCircle size={17} strokeWidth={1.1} />
            </a>
            <a href="/#contact" aria-label="Téléphone DA VINCI WATCHES" className="nav-icon">
              <Phone size={17} strokeWidth={1.1} />
            </a>
            <a href="/#contact" aria-label="Instagram DA VINCI WATCHES" className="nav-icon">
              <Instagram size={17} strokeWidth={1.1} />
            </a>
            <button type="button" onClick={openCart} aria-label="Ouvrir le panier" className="nav-icon relative">
              <ShoppingBag size={17} strokeWidth={1.1} />
              {count ? (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
                  {count}
                </span>
              ) : null}
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button type="button" onClick={openCart} aria-label="Ouvrir le panier" className="nav-icon relative">
              <ShoppingBag size={17} strokeWidth={1.1} />
              {count ? (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
                  {count}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="relative flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition-all duration-700 ease-premium hover:bg-white/10"
            >
              <span
                className={`absolute h-px w-5 bg-white transition-transform duration-700 ease-premium ${
                  open ? "translate-y-0 rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-white transition-transform duration-700 ease-premium ${
                  open ? "translate-y-0 -rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col justify-center bg-black/92 px-6 backdrop-blur-3xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="mx-auto w-full max-w-xl">
              {navItems.map(([label, href], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.045 + 0.12,
                    ease: [0.32, 0.72, 0, 1]
                  }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-5 font-display text-4xl text-white md:text-6xl"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
