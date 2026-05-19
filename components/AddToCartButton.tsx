"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

type AddToCartButtonProps = {
  slug: string;
  label?: string;
  className?: string;
};

export function AddToCartButton({ slug, label = "Ajouter au panier", className = "" }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem(slug)}
      className={`group inline-flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-black transition-all duration-700 ease-premium hover:bg-steel-100 active:scale-[0.98] ${className}`}
    >
      <ShoppingBag size={15} strokeWidth={1.2} />
      <span>{label}</span>
    </button>
  );
}
