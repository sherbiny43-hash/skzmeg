"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/CartContext";

const links = [
  { href: "/shop", label: "SHOP" },
  { href: "/shop?filter=new", label: "NEW DROP" },
  { href: "/collection/drop-001", label: "COLLECTIONS" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/90 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          aria-label="SKZM home"
        >
          <Image
            src="/brand/skzm-logo-white.png"
            alt="SKZM"
            width={36}
            height={34}
            className="h-7 sm:h-8 w-auto"
            priority
          />
          <span className="font-display text-lg sm:text-xl tracking-widest2 text-bone">
            SKZM
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-xs font-mono uppercase tracking-widest2 text-bone/70 hover:text-bone transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-blood transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={openCart}
            aria-label="Open cart"
            className="relative text-bone/80 hover:text-bone transition-colors"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-blood text-[10px] font-mono text-bone">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden text-bone/80 hover:text-bone flex flex-col gap-1.5 w-6"
          >
            <span className="block h-px w-full bg-current" />
            <span className="block h-px w-full bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-void flex flex-col">
          <div className="h-16 px-5 flex items-center justify-between border-b border-line">
            <span className="font-display text-lg tracking-widest2 text-bone">
              SKZM
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="text-bone text-3xl leading-none w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center px-8 gap-8">
            {links.map((l, i) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl text-bone uppercase tracking-wide animate-fadeUp"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="px-8 py-8 border-t border-line flex gap-6 text-xs font-mono uppercase tracking-widest2 text-ash">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
