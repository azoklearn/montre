"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { formatPrice } from "@/data/products";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { items, productsBySlug, count, subtotal, isOpen, closeCart, setQuantity, removeItem, clearCart } = useCart();
  const cartLines = items
    .map((item) => {
      const product = productsBySlug.get(item.slug);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean);

  const message = encodeURIComponent(
    `Bonjour DA VINCI WATCHES, je souhaite finaliser cette sélection : ${cartLines
      .map((line) => `${line!.product.name} x${line!.quantity}`)
      .join(" / ")}. Total indicatif : ${formatPrice(subtotal)}.`
  );

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Fermer le panier"
            className="fixed inset-0 z-50 bg-black/66 backdrop-blur-sm"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          />
          <motion.aside
            className="fixed bottom-0 right-0 top-0 z-[55] flex w-full max-w-[460px] flex-col border-l border-white/12 bg-black shadow-[0_0_120px_rgba(0,0,0,0.82)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.72, ease: [0.32, 0.72, 0, 1] }}
            aria-label="Panier"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/44">Sélection privée</p>
                <h2 className="mt-1 font-display text-3xl text-white">Panier ({count})</h2>
              </div>
              <button type="button" onClick={closeCart} className="nav-icon" aria-label="Fermer le panier">
                <X size={17} strokeWidth={1.1} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {cartLines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex size-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.045]">
                    <ShoppingBag size={24} strokeWidth={1.1} />
                  </div>
                  <p className="mt-5 font-display text-3xl">Votre sélection est vide.</p>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">
                    Ajoutez une montre pour préparer une demande prioritaire.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartLines.map((line) => (
                    <div key={line!.slug} className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-3">
                      <div className="flex gap-4">
                        <div className="relative size-24 shrink-0 overflow-hidden rounded-[1rem] bg-steel-900">
                          <Image
                            src={line!.product.image}
                            alt={line!.product.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-2xl text-white">{line!.product.name}</p>
                          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/42">
                            {line!.product.availability}
                          </p>
                          <p className="mt-3 text-sm text-white/72">{formatPrice(line!.product.price)}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-white/12">
                          <button
                            type="button"
                            aria-label="Diminuer la quantité"
                            className="flex size-9 items-center justify-center text-white/68 transition-colors duration-500 ease-premium hover:text-white"
                            onClick={() => setQuantity(line!.slug, line!.quantity - 1)}
                          >
                            <Minus size={14} strokeWidth={1.1} />
                          </button>
                          <span className="w-8 text-center text-sm">{line!.quantity}</span>
                          <button
                            type="button"
                            aria-label="Augmenter la quantité"
                            className="flex size-9 items-center justify-center text-white/68 transition-colors duration-500 ease-premium hover:text-white"
                            onClick={() => setQuantity(line!.slug, line!.quantity + 1)}
                          >
                            <Plus size={14} strokeWidth={1.1} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(line!.slug)}
                          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/42 transition-colors duration-500 ease-premium hover:text-white"
                        >
                          <Trash2 size={14} strokeWidth={1.1} />
                          Retirer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-white/10 p-5">
              <div className="mb-5 flex items-center justify-between text-sm">
                <span className="uppercase tracking-[0.2em] text-white/44">Total indicatif</span>
                <span className="font-display text-3xl text-white">{formatPrice(subtotal)}</span>
              </div>
              <a
                href={`https://bit.ly/DaVinciChat?text=${message}`}
                target="_blank"
                rel="noreferrer"
                className={`flex w-full items-center justify-center rounded-full px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-700 ease-premium ${
                  cartLines.length
                    ? "bg-white text-black hover:bg-steel-100"
                    : "pointer-events-none bg-white/12 text-white/30"
                }`}
              >
                Finaliser via WhatsApp
              </a>
              {cartLines.length ? (
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-4 w-full text-center text-[10px] uppercase tracking-[0.2em] text-white/34 transition-colors duration-500 ease-premium hover:text-white"
                >
                  Vider le panier
                </button>
              ) : null}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
