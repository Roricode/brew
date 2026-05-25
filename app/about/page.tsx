import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";

const VALUES = [
  {
    emoji: "🌱",
    title: "Sourcing éthique",
    text: "Nous travaillons directement avec des petits producteurs en Éthiopie, au Brésil et en Colombie. Chaque grain est sélectionné à la main pour garantir une qualité irréprochable.",
  },
  {
    emoji: "🔥",
    title: "Torréfaction sur place",
    text: "Notre torréfacteur artisanal opère chaque matin avant l'ouverture. Le café que vous dégustez a été torréfié il y a moins de 48 heures — jamais plus.",
  },
  {
    emoji: "🤝",
    title: "Ancrage local",
    text: "Nos pâtisseries viennent du boulanger du quartier. Nos produits laitiers, d'une ferme à 30 km. Nous croyons que le café artisanal commence par une communauté forte.",
  },
];

const TIMELINE = [
  { year: "2018", event: "Ouverture du premier Onea. rue de la Barre, Lyon — 20 m², un espresso et un rêve." },
  { year: "2019", event: "Installation du premier torréfacteur artisanal. Fin des fournisseurs tiers, début de notre propre blend signature." },
  { year: "2021", event: "Lancement de la carte pâtisseries en collaboration avec la boulangerie Félix voisine." },
  { year: "2023", event: "Ouverture du deuxième espace, plus grand, avec un comptoir formation barista ouvert au public." },
  { year: "2025", event: "Onea. certifié B Corp. Notre engagement pour un café durable, reconnu officiellement." },
];

export default function AboutPage() {
  return (
    <div className="bg-cream-100">

      {/* ── Hero ── */}
      <section className="relative h-[420px] lg:h-[520px] overflow-hidden">
        <Image
          src="/images/about-hero.webp"
          alt="Comptoir du café Onea avec barista"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mocha-900/60 via-mocha-900/40 to-mocha-900/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="inline-block bg-terra-500/90 text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Notre histoire
          </span>
          <h1 className="font-display font-black text-5xl lg:text-6xl text-cream-50 leading-tight max-w-2xl">
            Nés de la passion,<br />
            <em className="text-terra-300 not-italic">gardés par l&apos;amour du café.</em>
          </h1>
          <p className="mt-4 text-cream-200 text-lg max-w-lg leading-relaxed">
            Depuis 2018, Onea. réinvente la pause café à Lyon avec exigence et chaleur.
          </p>
        </div>
      </section>

      {/* ── Histoire ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[460px] rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(28,10,0,.15)]">
            <Image
              src="/images/founder-photo.webp"
              alt="Barista Onea souriant avec un cappuccino"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-5 right-5 bg-white rounded-2xl px-4 py-3 shadow-lg">
              <p className="text-xs font-extrabold text-mocha-500 uppercase tracking-wide">Fondateur</p>
              <p className="text-sm font-bold text-mocha-900">Théo &amp; Malia Bouchard</p>
            </div>
          </div>

          <div>
            <span className="text-terra-500 text-xs font-extrabold uppercase tracking-widest">Les origines</span>
            <h2 className="font-display font-black text-4xl text-mocha-900 mt-2 mb-6 leading-tight">
              Le café comme art de vivre
            </h2>
            <div className="flex flex-col gap-4 text-mocha-600 leading-relaxed font-sans">
              <p>
                Tout commence avec Onéa, la grand-mère de Théo — une femme de
                Lyon qui préparait son café à l&apos;ancienne chaque matin, avec une
                précision et un rituel qui hypnotisaient toute la famille.
              </p>
              <p>
                En 2018, Théo et sa compagne Malia quittent leurs emplois dans
                la finance pour ouvrir un minuscule comptoir de 20 m² rue de la
                Barre. Pas de VC, pas d&apos;investisseurs — juste leurs économies,
                leurs mains et une obsession pour le café bien fait.
              </p>
              <p>
                L&apos;idée était simple : servir le meilleur espresso de Lyon, préparé
                avec des grains torréfiés sur place, dans un espace où les gens
                se sentent vraiment chez eux. Pas une chaîne. Pas un concept.
                Un café, point.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/shop">
                <Button variant="accent" size="lg">Découvrir notre menu</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-terra-500 text-xs font-extrabold uppercase tracking-widest">Notre chemin</span>
            <h2 className="font-display font-black text-4xl text-mocha-900 mt-2">Les grandes étapes</h2>
          </div>

          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-cream-300" />
            <div className="flex flex-col gap-8">
              {TIMELINE.map(({ year, event }) => (
                <div key={year} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-14 text-right">
                    <span className="font-display font-black text-lg text-terra-500">{year}</span>
                  </div>
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="w-5 h-5 rounded-full bg-terra-500 border-4 border-cream-50 shadow" />
                  </div>
                  <p className="text-mocha-600 leading-relaxed font-sans pt-0.5">{event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Valeurs ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-terra-500 text-xs font-extrabold uppercase tracking-widest">Ce en quoi nous croyons</span>
            <h2 className="font-display font-black text-4xl text-mocha-900 mt-2">Nos engagements</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {VALUES.map(({ emoji, title, text }) => (
              <div key={title} className="bg-cream-50 rounded-2xl p-8 flex flex-col gap-4">
                <span className="text-4xl">{emoji}</span>
                <h3 className="font-display font-bold text-xl text-mocha-900">{title}</h3>
                <p className="text-mocha-600 leading-relaxed text-sm font-sans">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Photo pleine largeur + CTA ── */}
      <section className="relative h-64 lg:h-80 overflow-hidden">
        <Image
          src="/images/coffee-preparation.webp"
          alt="Préparation d'un café en méthode par infusion"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-mocha-900/60 flex items-center justify-center">
          <div className="text-center">
            <p className="font-display font-black text-3xl text-cream-50 mb-6">
              Prêt à vivre l&apos;expérience Onea.&nbsp;?
            </p>
            <Link href="/shop">
              <Button variant="accent" size="xl">Voir notre menu</Button>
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
          <p className="text-sm text-mocha-500">Torréfié avec soin · Chaque matin · Pour vous</p>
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
