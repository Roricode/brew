/**
 * CategoryBadge — Onea Design System
 * Icône circulaire colorée avec label, utilisée pour la navigation par catégorie.
 * Server Component compatible (pas d'état).
 */

type Category =
  | "coffee"
  | "drinks"
  | "tea"
  | "bakery"
  | "desserts"
  | "chocolate";

interface CategoryBadgeProps {
  category: Category;
  /** Surcharge du label affiché (utilise le label par défaut sinon) */
  label?: string;
  /** Taille de l'icône circulaire */
  size?: "sm" | "md" | "lg";
  /** Rendu cliquable avec un lien */
  href?: string;
  active?: boolean;
}

const CATEGORY_MAP: Record<
  Category,
  { emoji: string; label: string; bg: string }
> = {
  coffee:    { emoji: "☕", label: "Coffee",    bg: "bg-sage-500" },
  drinks:    { emoji: "🥤", label: "Drinks",    bg: "bg-teal-500" },
  tea:       { emoji: "🍵", label: "Tea",       bg: "bg-terra-400" },
  bakery:    { emoji: "🧁", label: "Bakery",    bg: "bg-gold-500" },
  desserts:  { emoji: "🍰", label: "Desserts",  bg: "bg-rose-500" },
  chocolate: { emoji: "🍫", label: "Chocolate", bg: "bg-mocha-700" },
};

const sizeClasses = {
  sm: { circle: "w-10 h-10 text-lg", label: "text-[10px]" },
  md: { circle: "w-16 h-16 text-2xl", label: "text-[11px]" },
  lg: { circle: "w-20 h-20 text-3xl", label: "text-xs"    },
};

function BadgeContent({
  category,
  label,
  size = "md",
  active = false,
}: Omit<CategoryBadgeProps, "href">) {
  const { emoji, label: defaultLabel, bg } = CATEGORY_MAP[category];
  const { circle, label: labelSize } = sizeClasses[size];

  return (
    <span className="flex flex-col items-center gap-2 cursor-pointer select-none group">
      <span
        className={[
          circle, bg,
          "rounded-full grid place-items-center",
          "shadow-[0_4px_12px_rgba(28,10,0,.12)]",
          "transition-transform duration-[250ms] ease-[cubic-bezier(.34,1.56,.64,1)]",
          "group-hover:scale-110 group-hover:-translate-y-0.5",
          active ? "ring-2 ring-terra-500 ring-offset-2 ring-offset-cream-100" : "",
        ].join(" ")}
      >
        {emoji}
      </span>
      <span
        className={[
          labelSize,
          "font-extrabold tracking-[0.1em] uppercase",
          active ? "text-terra-600" : "text-mocha-700",
        ].join(" ")}
      >
        {label ?? defaultLabel}
      </span>
    </span>
  );
}

export function CategoryBadge({ href, ...props }: CategoryBadgeProps) {
  if (href) {
    return (
      <a href={href} className="no-underline">
        <BadgeContent {...props} />
      </a>
    );
  }

  return <BadgeContent {...props} />;
}

/*
 * Exemples d'utilisation
 * ──────────────────────
 * <CategoryBadge category="coffee" />
 * <CategoryBadge category="tea"   size="lg" active href="/shop?cat=tea" />
 *
 * // Bande de catégories complète
 * const CATEGORIES: Category[] = ["coffee","drinks","tea","bakery","desserts","chocolate"];
 *
 * <div className="flex gap-6 justify-center">
 *   {CATEGORIES.map(cat => (
 *     <CategoryBadge key={cat} category={cat} href={`/shop?cat=${cat}`} />
 *   ))}
 * </div>
 */
