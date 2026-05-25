/**
 * Button — Onea Design System
 * Toujours un composant client si onClick est fourni.
 * Usage sans onClick → Server Component compatible.
 */

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "accent" | "outline" | "ghost" | "inverse";
type Size    = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?:    Size;
  icon?:    ReactNode;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-mocha-900 text-cream-100 hover:bg-mocha-800 hover:-translate-y-px hover:shadow-lg",
  accent:
    "bg-terra-500 text-white shadow-[0_8px_24px_rgba(198,93,43,.28)] hover:bg-terra-600 hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(198,93,43,.38)]",
  outline:
    "bg-transparent text-mocha-800 border border-cream-300 hover:bg-cream-100 hover:border-cream-400",
  ghost:
    "bg-transparent text-terra-600 hover:bg-terra-50",
  inverse:
    "bg-white text-mocha-900 hover:bg-cream-100 hover:-translate-y-px",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-xs  px-4  py-1.5 gap-1.5",
  md: "text-sm  px-5  py-2.5 gap-2",
  lg: "text-base px-7  py-3   gap-2",
  xl: "text-lg  px-9  py-3.5 gap-2.5",
};

export function Button({
  variant = "primary",
  size    = "md",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={[
        "inline-flex items-center justify-center rounded-full font-bold font-sans",
        "transition-all duration-[250ms] ease-[cubic-bezier(.4,0,.2,1)]",
        "active:translate-y-0 active:scale-[.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terra-400",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
    >
      {icon && (
        <span className="size-5 rounded-full bg-terra-400 grid place-items-center text-[10px] text-white flex-shrink-0">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
}

/*
 * Exemples d'utilisation
 * ──────────────────────
 * <Button variant="accent" size="lg">Commandez</Button>
 * <Button variant="primary" icon="▶">Get Promo</Button>
 * <Button variant="outline" size="sm">Documentation</Button>
 * <Button variant="ghost">En savoir plus</Button>
 */
