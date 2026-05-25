import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";
import { featuredItems } from "@/lib/menu";

const CATEGORY_BADGES = [
  { emoji: "☕", label: "Espresso",    href: "/shop?cat=Espresso",                   bg: "bg-mocha-700" },
  { emoji: "🥛", label: "Boissons",    href: "/shop?cat=Boissons+%C3%A0+base+d%27espresso", bg: "bg-cream-400" },
  { emoji: "🥐", label: "Pâtisseries", href: "/shop?cat=P%C3%A2tisseries",            bg: "bg-gold-500"  },
  { emoji: "🥪", label: "Sandwichs",   href: "/shop?cat=Sandwichs",                  bg: "bg-sage-500"  },
  { emoji: "🧊", label: "Froides",     href: "/shop?cat=Boissons+Froides",           bg: "bg-teal-500"  },
];

export default function Home() {
  const specialties = featuredItems.slice(0, 4);

  return (
    <div className="bg-cream-100">

      {/* ── Hero ── */}
      <section className="relative min-h-[620px] lg:min-h-[720px] flex items-center overflow-hidden">

        {/* Image de fond */}
        <Image
          src="/images/hero-barista.webp"
          alt="Barista en tablier préparant un café dans un café chaleureux"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />

        {/* Dégradé sombre pour la lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-r from-mocha-900/85 via-mocha-900/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-mocha-900/50 via-transparent to-transparent" />

        {/* Contenu */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="max-w-xl flex flex-col gap-6">

            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-cream-100 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full w-fit">
              <span>☕</span> Café Artisanal · Torréfaction locale
            </span>

            <h1 className="font-display font-black text-5xl lg:text-[3.75rem] text-cream-50 leading-[1.08]">
              Votre pause,{" "}
              <em className="text-terra-300 not-italic">réinventée.</em>
            </h1>

            <p className="text-cream-200 text-lg leading-relaxed font-sans">
              Des espressos torréfiés sur place chaque matin, des pâtisseries
              artisanales et des spécialités maison préparées avec soin —
              le tout dans un cadre chaleureux et intime.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/shop">
                <Button variant="accent" size="lg">Voir le menu</Button>
              </Link>
              <Link href="/about">
                <Button variant="inverse" size="lg">Notre histoire</Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-6 border-t border-white/20 mt-2">
              {[
                { value: "2018", label: "Fondé à Lyon" },
                { value: "100%", label: "Torréfaction locale" },
                { value: "20+",  label: "Spécialités maison" },
              ].map(({ value, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="font-display font-black text-2xl text-terra-300">{value}</span>
                  <span className="text-xs font-semibold text-cream-300 uppercase tracking-wide">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Badge flottant bas droite */}
        <div className="absolute bottom-8 right-8 hidden lg:flex bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-xl items-center gap-3 z-10">
          <span className="text-2xl">⭐</span>
          <div>
            <p className="text-xs font-extrabold text-mocha-900 uppercase tracking-wide">Spécialité du jour</p>
            <p className="text-sm font-bold text-terra-500">Latte Caramel Artisanal</p>
          </div>
        </div>
      </section>

      {/* ── Catégories ── */}
      <section className="py-14 border-t border-cream-200 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-display font-bold text-2xl text-mocha-900 text-center mb-10">
            Explorer par catégorie
          </h2>
          <div className="flex flex-wrap gap-8 justify-center">
            {CATEGORY_BADGES.map(({ emoji, label, href, bg }) => (
              <a key={label} href={href} className="no-underline group flex flex-col items-center gap-2">
                <span className={[
                  "w-16 h-16 rounded-full grid place-items-center text-2xl",
                  bg,
                  "shadow-[0_4px_12px_rgba(28,10,0,.12)]",
                  "transition-transform duration-[250ms] ease-[cubic-bezier(.34,1.56,.64,1)]",
                  "group-hover:scale-110 group-hover:-translate-y-0.5",
                ].join(" ")}>
                  {emoji}
                </span>
                <span className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-mocha-700">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Spécialités ── */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-terra-500 text-xs font-extrabold uppercase tracking-widest">Sélection du barista</span>
              <h2 className="font-display font-bold text-3xl text-mocha-900 mt-1">Nos spécialités</h2>
            </div>
            <Link href="/shop" className="text-sm font-bold text-terra-500 hover:text-terra-600 transition-colors">
              Tout voir →
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 justify-center sm:justify-start">
            {specialties.map((item) => (
              <ProductCard
                key={item.name}
                title={item.name}
                price={`$${item.price.toFixed(2)}`}
                image={item.emoji}
                bgColor={item.bgColor}
                mention={item.mention}
                href={`/shop?cat=${encodeURIComponent(item.category)}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Ambiance photo ── */}
      <section className="relative h-72 lg:h-96 overflow-hidden">
        <Image
          src="/images/interior-ambiance.webp"
          alt="Intérieur chaleureux du café Onea"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-mocha-900/70 to-mocha-900/20 flex items-center">
          <div className="max-w-6xl mx-auto px-6">
            <p className="font-display font-black text-3xl lg:text-4xl text-cream-50 max-w-sm leading-tight">
              Un endroit où chaque tasse raconte une histoire.
            </p>
            <Link href="/about" className="mt-6 inline-block">
              <Button variant="inverse" size="lg">Découvrir notre histoire</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-cream-200 py-10 bg-cream-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span>☕</span>
            <span className="font-display font-extrabold text-lg text-mocha-900">
              Onea<span className="text-terra-500">.</span>
            </span>
          </div>
          <p className="text-sm text-mocha-500 font-sans">Torréfié avec soin · Chaque matin · Pour vous</p>
          <div className="flex gap-4 text-sm font-semibold text-mocha-600">
            <Link href="/shop"  className="hover:text-terra-500 transition-colors">Menu</Link>
            <span className="text-cream-300">·</span>
            <Link href="/about" className="hover:text-terra-500 transition-colors">À propos</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
