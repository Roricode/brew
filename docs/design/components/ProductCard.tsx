/**
 * ProductCard — Onea Design System
 * Carte produit avec image circulaire sur fond coloré, titre et prix.
 * Server Component (pas d'état client).
 */

interface ProductCardProps {
  title:   string;
  price:   string;
  /** Emoji ou URL d'image */
  image:   string;
  /** Couleur de fond du cercle image (token CSS ou valeur hex) */
  bgColor: string;
  href?:   string;
}

export function ProductCard({ title, price, image, bgColor, href }: ProductCardProps) {
  const isEmoji = image.length <= 4;

  const card = (
    <div className="
      bg-white rounded-[20px] p-5 flex flex-col gap-3
      w-44 cursor-pointer
      shadow-[0_4px_6px_rgba(28,10,0,.08),0_2px_4px_rgba(28,10,0,.05)]
      transition-all duration-[250ms] ease-[cubic-bezier(.34,1.56,.64,1)]
      hover:-translate-y-1.5
      hover:shadow-[0_10px_20px_rgba(28,10,0,.10),0_4px_8px_rgba(28,10,0,.04)]
    ">
      {/* Image / Emoji circulaire */}
      <div
        className="w-full aspect-square rounded-full grid place-items-center overflow-hidden"
        style={{ background: bgColor }}
      >
        {isEmoji ? (
          <span className="text-5xl select-none">{image}</span>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Infos */}
      <h3 className="font-extrabold text-sm leading-tight text-mocha-900">
        {title}
      </h3>
      <p className="font-bold text-sm text-terra-500">{price}</p>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block no-underline">
        {card}
      </a>
    );
  }

  return card;
}

/*
 * Exemples d'utilisation
 * ──────────────────────
 * <ProductCard
 *   title="Nutella Mudslide"
 *   price="$30.00"
 *   image="🥤"
 *   bgColor="var(--color-terra-300)"
 *   href="/products/nutella-mudslide"
 * />
 *
 * <ProductCard
 *   title="Caramel Frappuccino"
 *   price="$40.00"
 *   image="/images/frappuccino.png"
 *   bgColor="var(--color-gold-400)"
 * />
 */
