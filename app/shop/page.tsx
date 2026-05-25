import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { menuItems, categories, type MenuCategory } from "@/lib/menu";

const CATEGORY_META: Record<MenuCategory, { emoji: string; bg: string }> = {
  "Espresso":                   { emoji: "☕", bg: "bg-mocha-700" },
  "Boissons à base d'espresso": { emoji: "🥛", bg: "bg-cream-400" },
  "Pâtisseries":                { emoji: "🥐", bg: "bg-gold-500"  },
  "Sandwichs":                  { emoji: "🥪", bg: "bg-sage-500"  },
  "Boissons Froides":           { emoji: "🧊", bg: "bg-teal-500"  },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { cat } = await searchParams;
  const activeCategory = typeof cat === "string" ? (cat as MenuCategory) : null;

  const displayed = activeCategory
    ? menuItems.filter((i) => i.category === activeCategory)
    : menuItems;

  return (
    <div className="bg-cream-100 min-h-screen pb-20">

      {/* En-tête */}
      <div className="bg-white border-b border-cream-200 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="font-display font-black text-4xl text-mocha-900 mb-1">
            Notre Menu
          </h1>
          <p className="text-mocha-500 font-sans">
            {displayed.length} produit{displayed.length > 1 ? "s" : ""}
            {activeCategory ? ` · ${activeCategory}` : " · Toutes catégories"}
          </p>
        </div>
      </div>

      {/* Filtres catégorie */}
      <div className="sticky top-[72px] z-10 bg-cream-100/95 backdrop-blur border-b border-cream-200 py-4">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap gap-3 items-center">
          <Link
            href="/shop"
            className={[
              "px-4 py-1.5 rounded-full text-sm font-bold transition-colors duration-150",
              !activeCategory
                ? "bg-mocha-900 text-cream-100"
                : "bg-white text-mocha-600 border border-cream-300 hover:border-cream-400 hover:bg-cream-50",
            ].join(" ")}
          >
            Tout voir
          </Link>

          {categories.map((cat) => {
            const meta = CATEGORY_META[cat];
            const isActive = activeCategory === cat;
            return (
              <Link
                key={cat}
                href={`/shop?cat=${encodeURIComponent(cat)}`}
                className={[
                  "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold transition-colors duration-150",
                  isActive
                    ? "bg-terra-500 text-white shadow-[0_4px_12px_rgba(198,93,43,.30)]"
                    : "bg-white text-mocha-600 border border-cream-300 hover:border-terra-300 hover:text-terra-600",
                ].join(" ")}
              >
                <span>{meta.emoji}</span>
                {cat}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Grille produits */}
      <div className="max-w-6xl mx-auto px-6 pt-10">
        {displayed.length === 0 ? (
          <p className="text-center text-mocha-500 py-20">Aucun produit trouvé.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
            {displayed.map((item) => (
              <ProductCard
                key={item.name}
                title={item.name}
                price={`$${item.price.toFixed(2)}`}
                image={item.emoji}
                bgColor={item.bgColor}
                mention={item.mention}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
