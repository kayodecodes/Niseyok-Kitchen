"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useCart } from "./Cart";

const links = [
  ["/menu", "Menu"],
  ["/#catering", "Catering"],
  ["/#story", "Our Story"],
  ["/#visit", "Visit"],
];

export default function Header() {
  const [menu, setMenu] = useState(false);
  const { count, open } = useCart();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  // Close on escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ivory/10 bg-forest/95 text-ivory backdrop-blur-md supports-[backdrop-filter]:bg-forest/80">
      <div className="wrap flex h-20 items-center justify-between gap-4">
        {/* Brand — logo */}
        <Link
          href="/"
          onClick={() => setMenu(false)}
          aria-label="Niseyok Kitchen — home"
          className="group flex shrink-0 items-center transition-opacity duration-300 hover:opacity-90"
        >
          <Image
            src="/images/logo-white2.png"
            alt="Niseyok Kitchen"
            width={240}
            height={72}
            priority
            sizes="240px"
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-16"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="group relative rounded-full px-4 py-2 text-sm font-medium tracking-wide text-ivory/80 transition-colors duration-200 hover:text-ivory"
            >
              {label}
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Cart / Order Button */}
          <button
            onClick={open}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-ivory transition-all duration-300 hover:border-gold hover:bg-gold hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 sm:px-5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="hidden sm:inline">Order</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ivory/15 px-1.5 text-xs font-bold transition-colors duration-300 group-hover:bg-forest/20">
              {count}
            </span>
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenu((m) => !m)}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-nav"
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 bg-ivory/5 transition-all duration-300 hover:border-gold/50 hover:bg-ivory/10 md:hidden"
          >
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-[2px] w-full rounded-full bg-ivory transition-all duration-300 ease-out ${
                  menu ? "translate-y-[7px] rotate-45" : "group-hover:w-4/5"
                }`}
              />
              <span
                className={`block h-[2px] w-full rounded-full bg-ivory transition-all duration-300 ease-out ${
                  menu ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2px] w-full rounded-full bg-ivory transition-all duration-300 ease-out ${
                  menu ? "-translate-y-[7px] -rotate-45" : "group-hover:ml-auto group-hover:w-4/5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-20 z-40 bg-forest/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          menu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenu(false)}
        aria-hidden="true"
      />

      {/* Mobile Nav */}
      <nav
        id="mobile-nav"
        className={`fixed inset-x-0 top-20 z-40 origin-top overflow-hidden border-b border-ivory/10 bg-forest shadow-2xl shadow-black/40 transition-all duration-300 ease-out md:hidden ${
          menu
            ? "pointer-events-auto max-h-[calc(100vh-5rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="wrap flex flex-col gap-1 py-6">
          {links.map(([href, label], i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenu(false)}
              style={{ transitionDelay: menu ? `${i * 50 + 100}ms` : "0ms" }}
              className={`group flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-2xl font-medium text-ivory/90 transition-all duration-300 hover:bg-ivory/5 hover:text-gold ${
                menu ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
              }`}
            >
              <span>{label}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 -translate-x-2 text-gold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          ))}

          <div className="mt-4 border-t border-ivory/10 pt-5">
            <button
              onClick={() => {
                setMenu(false);
                open();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-forest transition-transform duration-200 active:scale-[0.98]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              Order Now ({count})
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}