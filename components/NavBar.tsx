"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink { label: string; href: string; }

const LINKS: NavLink[] = [
  { label: "Accueil",   href: "/" },
  { label: "Menu",      href: "/shop" },
  { label: "À propos",  href: "/about" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-[200] w-full bg-cream-100/90 backdrop-blur-md border-b border-cream-200">
      <nav className="max-w-6xl mx-auto px-6 h-[72px] flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-lg">☕</span>
          <span className="font-display font-extrabold text-xl text-mocha-900 tracking-tight">
            Onea<span className="text-terra-500">.</span>
          </span>
        </Link>

        <div className="h-5 w-px bg-cream-300 hidden md:block" />

        <ul className="hidden md:flex items-center gap-1 flex-1 list-none m-0 p-0">
          {LINKS.map(({ label, href }) => {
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

        <div className="ml-auto flex-shrink-0">
          <Link
            href="/reservation"
            className="inline-flex items-center gap-2 bg-terra-500 hover:bg-terra-600 text-white text-sm font-bold px-5 py-2 rounded-full transition-all duration-150 shadow-[0_4px_14px_rgba(198,93,43,.30)] hover:shadow-[0_6px_20px_rgba(198,93,43,.40)] hover:-translate-y-px"
          >
            <span>🗓</span> Réserver une table
          </Link>
        </div>
      </nav>
    </header>
  );
}
