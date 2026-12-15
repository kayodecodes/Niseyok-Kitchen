"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { meals, naira, wa } from "@/data/site";

const Ctx = createContext({ count: 0, add: (_: string) => {}, open: () => {} });
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);
  const [delivery, setDelivery] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("niseyok-cart") ?? "{}"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("niseyok-cart", JSON.stringify(cart));
      } catch {}
  }, [cart, ready]);

  const change = (id: string, by: number) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] ?? 0) + by };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const open = () => ref.current?.showModal();
  const close = () => ref.current?.close();
  const lines = meals.filter((m) => cart[m.id]);
  const count = lines.reduce((t, m) => t + cart[m.id], 0);
  const total = naira(lines.reduce((t, m) => t + m.price * cart[m.id], 0));

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(
      wa(
        [
          "New order request",
          ...lines.map((m) => `${cart[m.id]} x ${m.name} (${naira(m.price)})`),
          `Subtotal: ${total}`,
          `Name: ${f.get("name")}`,
          `Phone: ${f.get("phone")}`,
          delivery ? `Delivery to: ${f.get("address")}` : "Pickup",
          `Notes: ${f.get("notes") || "None"}`,
        ].join("\n")
      ),
      "_blank",
      "noopener"
    );
  }

  return (
    <Ctx.Provider value={{ count, add: (id) => { change(id, 1); open(); }, open }}>
      {children}

      <dialog
        ref={ref}
        aria-label="Your order"
        className="m-0 ml-auto h-dvh w-full max-w-md bg-ivory p-0 text-forest shadow-2xl backdrop:bg-forest/50 backdrop:backdrop-blur-sm md:max-w-lg [&[open]]:animate-slide-in"
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gold" aria-hidden="true">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold leading-tight">Your order</h2>
                <p className="text-xs text-forest/60">
                  {count > 0 ? `${count} item${count > 1 ? "s" : ""}` : "Empty"}
                </p>
              </div>
            </div>
            <button
              onClick={close}
              aria-label="Close order"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-white transition-all duration-200 hover:border-forest/30 hover:bg-forest/5 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {!lines.length ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9 text-gold" aria-hidden="true">
                    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                </div>
                <p className="font-display text-xl font-medium">Your order is empty</p>
                <p className="mt-1 max-w-xs text-sm text-forest/60">
                  Add a meal from the menu to get started.
                </p>
                <button onClick={close} className="btn btn-gold mt-6">
                  Browse the menu
                </button>
              </div>
            ) : (
              <form onSubmit={send} className="space-y-5">
                {/* Line items */}
                <div className="space-y-3">
                  {lines.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white p-3 transition-shadow hover:shadow-sm"
                    >
                      <Image
                        src={m.image}
                        alt=""
                        width={72}
                        height={72}
                        className="h-18 w-18 shrink-0 rounded-xl object-cover"
                        style={{ height: 72, width: 72 }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{m.name}</p>
                        <p className="text-sm text-forest/70">
                          {naira(m.price)} × {cart[m.id]}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/15 text-lg leading-none transition-all duration-200 hover:border-forest/40 hover:bg-forest/5 active:scale-90"
                          aria-label={`Remove one ${m.name}`}
                          onClick={() => change(m.id, -1)}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">
                          {cart[m.id]}
                        </span>
                        <button
                          type="button"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/15 text-lg leading-none transition-all duration-200 hover:border-forest/40 hover:bg-forest/5 active:scale-90"
                          aria-label={`Add one ${m.name}`}
                          onClick={() => change(m.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal */}
                <div className="flex items-center justify-between rounded-2xl bg-gold/10 px-4 py-3 ring-1 ring-gold/30">
                  <span className="text-sm font-medium uppercase tracking-wide text-forest/70">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl font-semibold text-forest">
                    {total}
                  </span>
                </div>

                {/* Pickup / Delivery toggle */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-forest/60">
                    How would you like it?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[false, true].map((d) => (
                      <button
                        type="button"
                        key={String(d)}
                        aria-pressed={delivery === d}
                        onClick={() => setDelivery(d)}
                        className={`flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                          delivery === d
                            ? "border-forest bg-forest text-ivory shadow-sm"
                            : "border-forest/15 bg-white text-forest/80 hover:border-forest/30 hover:bg-forest/5"
                        }`}
                      >
                        {d ? (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                              <path d="M10 17h4V5H2v12h3" /><path d="M14 17h1a2 2 0 0 0 2-2V9l-4-4" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" />
                            </svg>
                            Delivery
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" />
                            </svg>
                            Pickup
                          </>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact fields */}
                <div className="space-y-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-forest/60">
                    Your details
                  </p>
                  <input
                    className="field w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                    name="name"
                    required
                    aria-label="Full name"
                    placeholder="Full name"
                  />
                  <input
                    className="field w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                    name="phone"
                    type="tel"
                    required
                    aria-label="Phone number"
                    placeholder="Phone number"
                  />
                  {delivery && (
                    <textarea
                      className="field w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                      name="address"
                      required
                      aria-label="Delivery address"
                      placeholder="Delivery address"
                      rows={2}
                    />
                  )}
                  <textarea
                    className="field w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-forest/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                    name="notes"
                    aria-label="Special instructions"
                    placeholder="Special instructions (optional)"
                    rows={2}
                  />
                </div>

                {/* Submit */}
                <button className="btn btn-gold w-full rounded-full py-3.5 text-base">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mr-2 inline h-5 w-5" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Send order on WhatsApp
                </button>
                <p className="pb-2 text-center text-xs text-forest/60">
                  We confirm availability, delivery fee and payment with you directly.
                </p>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}