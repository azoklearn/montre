"use client";

import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type PremiumButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "light" | "dark";
};

export function PremiumButton({
  children,
  className = "",
  variant = "light",
  ...props
}: PremiumButtonProps) {
  const variantClass =
    variant === "light"
      ? "bg-white text-black hover:bg-steel-100"
      : "bg-black text-white ring-1 ring-white/18 hover:bg-steel-900";

  return (
    <a
      className={`group inline-flex items-center gap-4 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] transition-all duration-700 ease-premium active:scale-[0.98] ${variantClass} ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`flex size-8 items-center justify-center rounded-full transition-all duration-700 ease-premium group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:scale-105 ${
          variant === "light" ? "bg-black text-white" : "bg-white text-black"
        }`}
      >
        <ArrowUpRight size={15} strokeWidth={1.2} />
      </span>
    </a>
  );
}
