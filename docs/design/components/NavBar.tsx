/**
 * NavBar — Onea Design System
 * Barre de navigation principale avec logo, liens et champ de recherche.
 * Marque les liens actifs via pathname (nécessite "use client").
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchInput } from "./SearchInput";

interface NavLink {
  label: string;
  href:  string;
}

interface NavBarProps {
  links?: NavLink[];
  onSearch?: (query: string) => void;
}

const DEFAULT_LINKS: NavLink[] = [
  { label: "Home",   href: "/" },
  { label: "Shop",   href: "/shop" },
  { label: "Vendor", href: "/vendor" },
  { label: "Pages",  href: "/pages" },
  { label: "Blog",   href: "/blog" },
];

export function NavBar({ links = DEFAULT_LINKS, onSearch }: NavBarProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-[200] w-full bg-cream-100/90 backdrop-blur-md border-b border-cream-200">
      <nav className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center gap-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          {/* Icône tasse */}
          <span className="text-mocha-900 text-lg">☕</span>
          <span className="font-display font-extrabold text-xl text-mocha-900 tracking-tight">
            Onea<span className="text-terra-500">.</span>
          </span>
        </Link>

        {/* Séparateur */}
        <div className="h-5 w-px bg-cream-300 hidden md:block" />

        {/* Liens */}
        <ul className="hidden md:flex items-center gap-1 flex-1 justify-center list-none m-0 p-0">
          {links.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={[
                    "px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150",
                    isActive
                      ? "bg-terra-100 text-terra-600"
                      : "text-mocha-600 hover:text-mocha-900 hover:bg-cream-200",
                  ].join(" ")}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Recherche */}
        <div className="ml-auto flex-shrink-0">
          <SearchInput
            placeholder="Search..."
            onSearch={onSearch}
          />
        </div>

      </nav>
    </header>
  );
}

/*
 * Exemples d'utilisation
 * ──────────────────────
 * // Dans app/layout.tsx :
 * <NavBar />
 *
 * // Avec liens personnalisés :
 * <NavBar
 *   links={[
 *     { label: "Accueil", href: "/" },
 *     { label: "Menu",    href: "/menu" },
 *   ]}
 *   onSearch={(q) => router.push(`/search?q=${q}`)}
 * />
 */
