"use client";
import Image from "next/image";
import { useState } from "react";
import { meals, naira } from "@/data/site";
import { useCart } from "./Cart";

/* ---------------- Hero ---------------- */
export function Hero() {
  const [i, setI] = useState(0);
  const { add } = useCart();
  const m = meals[i];

  return (
    <div>
      {/* Main plate */}
      <div className="group relative aspect-square overflow-hidden rounded-2xl bg-sage shadow-[0_24px_60px_-30px_#173d2b80] ring-1 ring-forest/10">
        <Image
          key={m.id}
          src={m.image}
          alt={m.name}
          fill
          priority
          sizes="(min-width:1024px) 45vw, 100vw"
          className="plate object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {/* Soft vignette for text legibility on future overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Price chip */}
        <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-sm font-semibold text-forest shadow-sm backdrop-blur-sm">
          {naira(m.price)}
        </span>
      </div>

      {/* Details + CTA */}
      <div
        className="mt-5 flex flex-wrap items-end justify-between gap-4"
        aria-live="polite"
      >
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-forest/50">
            Featured
          </p>
          <h3 className="mt-1 font-display text-3xl font-semibold leading-tight text-forest">
            {m.name}
          </h3>
          <p className="mt-1 text-base text-forest/70">{naira(m.price)}</p>
        </div>
        <button
          className="btn btn-gold shrink-0 rounded-full px-5 py-3 shadow-[0_8px_24px_-12px_#c49a55]"
          onClick={() => add(m.id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add to order
        </button>
      </div>

      {/* Thumbnails */}
      <div className="mt-6 grid grid-cols-6 gap-2.5">
        {meals.map((x, n) => (
          <button
            key={x.id}
            aria-label={`Show ${x.name}`}
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all duration-300 ${
              n === i
                ? "border-gold shadow-[0_6px_16px_-6px_#c49a55aa] scale-105"
                : "border-transparent opacity-60 hover:opacity-100 hover:border-forest/20"
            }`}
          >
            <Image
              src={x.image}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- MealGrid ---------------- */
export function MealGrid({ filters = false }: { filters?: boolean }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const { add } = useCart();

  const categories = ["All", ...new Set(meals.map((m) => m.category))];
  const shown = meals.filter(
    (m) =>
      (cat === "All" || m.category === cat) &&
      `${m.name} ${m.text}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      {filters && (
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          {/* Category pills */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((c) => {
              const active = c === cat;
              return (
                <button
                  key={c}
                  aria-pressed={active}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "border-forest bg-forest text-ivory shadow-[0_6px_16px_-8px_#173d2b]"
                      : "border-forest/15 bg-white text-forest/80 hover:border-forest/30 hover:bg-forest/5"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative sm:ml-auto sm:w-64">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/40"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              className="field w-full rounded-full !pl-9 !pr-4"
              type="search"
              aria-label="Search meals"
              placeholder="Search meals"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            {q && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-forest/10 text-forest/60 transition-colors hover:bg-forest/20 hover:text-forest"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3 w-3"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!shown.length && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest/20 bg-white/50 px-6 py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7 text-gold"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <p className="font-display text-xl font-medium text-forest">
            No meals match
          </p>
          <p className="mt-1 max-w-sm text-sm text-forest/60">
            Try another word or choose <strong>All</strong> to see the full
            menu.
          </p>
          {(q || cat !== "All") && (
            <button
              onClick={() => {
                setQ("");
                setCat("All");
              }}
              className="btn btn-gold mt-6 rounded-full"
            >
              Reset filters
            </button>
          )}
        </div>
      )}

      {/* Grid */}
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((m) => (
          <li key={m.id} className="group flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sage ring-1 ring-forest/10">
              <Image
                src={m.image}
                alt={m.name}
                fill
                sizes="(min-width:1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Category chip */}
              <span className="absolute left-3 top-3 rounded-full bg-ivory/95 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-forest shadow-sm backdrop-blur-sm">
                {m.category}
              </span>
            </div>

            <div className="mt-4 flex flex-1 flex-col">
              <h3 className="font-display text-2xl font-semibold leading-tight text-forest">
                {m.name}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-forest/70">
                {m.text}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-4">
                <span className="font-display text-xl font-semibold text-forest">
                  {naira(m.price)}
                </span>
                <button
                  onClick={() => add(m.id)}
                  aria-label={`Add ${m.name} to order`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-2 text-sm font-semibold text-forest transition-all duration-200 hover:border-gold hover:bg-gold hover:text-forest active:scale-95"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}