"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const NAV = [
  { label: "TOP", href: "/" },
  { label: "HAIR MASK", href: "/collections/hair-mask" },
  { label: "ALL PRODUCTS", href: "/collections/hair-mask" },
  { label: "ABOUT", href: "/#brand-story" },
  { label: "定期購入について", href: "/subscription" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-pharma-cream/85 backdrop-blur-md border-b border-pharma-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        {/* Left: mobile menu toggle */}
        <button
          className="md:hidden -ml-1 p-1"
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="block w-6 h-px bg-pharma-ink mb-1.5" />
          <span className="block w-6 h-px bg-pharma-ink mb-1.5" />
          <span className="block w-4 h-px bg-pharma-ink" />
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="font-cormorant text-xl md:text-2xl tracking-brand font-normal absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
        >
          PHARMA <span className="text-pharma-burgundy">21</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-jost text-[11px] tracking-[0.18em] uppercase text-pharma-ink-soft hover:text-pharma-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-4 md:gap-5">
          <button aria-label="検索" className="p-1 hidden md:block">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <button aria-label="カート" onClick={openCart} className="relative p-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M6 8h12l-1 12H7L6 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-pharma-burgundy text-white text-[9px] font-jost flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-pharma-cream border-t border-pharma-line animate-fade-up">
          <nav className="flex flex-col px-6 py-4">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-sans-jp text-sm py-3 border-b border-pharma-line/60 last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
