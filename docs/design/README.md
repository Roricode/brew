# Onea — Système de Conception

Système de conception complet pour **Onea.**, une plateforme café artisanal.
Conçu pour **Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript 5**.

---

## Structure

```
docs/design/
├── README.md              ← ce fichier
├── tokens.css             ← tous les tokens CSS custom properties
├── tailwind-theme.css     ← extension @theme Tailwind v4 (à copier dans globals.css)
├── style-guide.html       ← guide visuel interactif (ouvrir dans un navigateur)
└── components/
    ├── Button.tsx          ← bouton multi-variantes
    ├── ProductCard.tsx     ← carte produit circulaire
    ├── NavBar.tsx          ← barre de navigation sticky
    ├── SearchInput.tsx     ← champ de recherche capsule
    └── CategoryBadge.tsx   ← badge catégorie iconographique
```

---

## Démarrage rapide

### 1. Visualiser le guide de style

Ouvrir `docs/design/style-guide.html` directement dans un navigateur.
Le fichier est entièrement autonome (polices via Google Fonts, pas de dépendances locales).

### 2. Intégrer les tokens dans l'application

Copier le contenu de `tailwind-theme.css` dans `app/globals.css` :

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  --color-cream-100: #FAF0E6;
  --color-terra-500: #C65D2B;
  --font-display: 'Fraunces', Georgia, serif;
  --font-sans:    'Nunito', 'DM Sans', sans-serif;
  /* … voir tailwind-theme.css pour la liste complète */
}
```

### 3. Ajouter les polices dans le layout

```tsx
// app/layout.tsx
import { Fraunces, Nunito } from "next/font/google";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],          // optical size variable
});

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300","400","500","600","700","800","900"],
});
```

### 4. Utiliser les composants

```tsx
import { Button }        from "@/docs/design/components/Button";
import { ProductCard }   from "@/docs/design/components/ProductCard";
import { CategoryBadge } from "@/docs/design/components/CategoryBadge";

// Puis, dans votre page :
<Button variant="accent" size="lg">Commandez</Button>
<ProductCard title="Nutella Mudslide" price="$30.00" image="🥤" bgColor="var(--color-terra-300)" />
<CategoryBadge category="coffee" size="md" href="/shop?cat=coffee" />
```

---

## Palette principale

| Nom           | Token                  | Hex       | Usage                        |
|---------------|------------------------|-----------|------------------------------|
| Crème 100     | `--color-cream-100`    | `#FAF0E6` | Fond principal               |
| Moka 900      | `--color-mocha-900`    | `#1C0A00` | Texte principal              |
| Terre cuite   | `--color-terra-500`    | `#C65D2B` | Accent, CTA, prix            |
| Sauge 500     | `--color-sage-500`     | `#5A8A3D` | Catégorie Coffee, succès     |
| Sarcelle 500  | `--color-teal-500`     | `#2D7D6F` | Catégorie Drinks, info       |
| Or 500        | `--color-gold-500`     | `#D4A236` | Catégorie Tea, mise en valeur|

## Typographie

| Famille   | Variable           | Graisses    | Usage                       |
|-----------|--------------------|-------------|-----------------------------|
| Fraunces  | `--font-display`   | 300–900     | Titres, hero, accroche      |
| Nunito    | `--font-sans`      | 300–900     | Corps, UI, boutons, labels  |
| JetBrains | `--font-mono`      | 400–500     | Code, tokens, valeurs       |

## Décisions de conception

- **Rayons grands** (`rounded-full`, `rounded-[20px]`) : reflète l'aspect organique et chaud de la marque.
- **Ombres teintées moka** : évite les ombres grises froides, garde la cohérence chromatique.
- **Ease-spring** sur les cartes produit : micro-rebond qui donne vie aux éléments sans être excessif.
- **Terracotta `#C65D2B`** : couleur signature extraite directement de l'image de référence Onea.
- **Pas de mode sombre** : l'expérience café est intentionnellement chaleureuse et lumineuse.
