import Link from "next/link";
import { Hero, MealGrid } from "@/components/Meals";
import Quote from "@/components/Quote";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Best Restaurant in Lagos | Niseyok Kitchen — Nigerian Food & Catering",
  description:
    "Looking for the best restaurant in Lagos? Niseyok Kitchen serves authentic Nigerian food in Ojuelegba, Yaba. Order jollof rice, egusi, and catering for events across Lagos.",
};

const steps = [
  {
    n: "01",
    title: "Browse the Nigerian menu",
    text: "Pick your favourites — jollof rice, egusi, seafood okro, and more — from our rotating menu of Lagos classics.",
  },
  {
    n: "02",
    title: "Send your order on WhatsApp",
    text: "Your order lands in our kitchen chat with one tap. No app, no sign-up, no stress.",
  },
  {
    n: "03",
    title: "We cook fresh & deliver",
    text: "Freshly cooked Nigerian food, carefully packed, and delivered across Lagos when promised.",
  },
];

const testimonials = [
  {
    quote:
      "They catered our 120-person staff retreat in Victoria Island and every single plate came back empty. The best catering in Lagos, hands down.",
    name: "Adebola R.",
    role: "Operations Lead, Fintech Co.",
  },
  {
    quote:
      "The jollof rice is the best I've had in Lagos — my Sunday guests now expect Niseyok every week.",
    name: "Chioma A.",
    role: "Private client, Surulere",
  },
  {
    quote:
      "Booked for my mum's 70th in Ikeja. Communication was clear, the food was abundant, and the setup was spotless.",
    name: "Tunde O.",
    role: "Wedding & celebration",
  },
];

const faqs = [
  {
    q: "What makes Niseyok Kitchen the best restaurant in Lagos?",
    a: "We cook authentic Nigerian food fresh to order using family recipes from Ojuelegba. Our jollof rice, egusi, and seafood okro are consistently rated among the best in Lagos, and we cater events of every size across the city.",
  },
  {
    q: "Do you deliver Nigerian food across Lagos?",
    a: "Yes — we deliver across Lagos, from Yaba and Surulere to Victoria Island and Lekki. Delivery fees depend on distance and are confirmed on WhatsApp before you commit.",
  },
  {
    q: "How far in advance should I book catering in Lagos?",
    a: "For events under 50 guests, 48 hours is usually enough. For larger weddings, corporate events, or conferences, we recommend 2–3 weeks so we can lock in menu and logistics.",
  },
  {
    q: "How do I pay for my order?",
    a: "We confirm availability, delivery fee, and payment details directly with you on WhatsApp. Bank transfer and cash on delivery are both accepted.",
  },
  {
    q: "Can you handle dietary requirements for events?",
    a: "Absolutely. Let us know in the special instructions when you order and we'll adjust the menu — vegetarian, low-salt, and mild options are all available.",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-forest text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #C49A55 0, transparent 45%), radial-gradient(circle at 80% 80%, #C49A55 0, transparent 45%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="wrap relative grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Ojuelegba · Yaba · Lagos
            </p>

            <h1 className="font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
              Best Restaurant
              <span className="block bg-gradient-to-r from-ivory via-ivory to-gold bg-clip-text text-transparent">
                in Lagos.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-ivory/80">
              Authentic Nigerian food from Ojuelegba — jollof rice, egusi,
              seafood okro, and catering for meetings, weddings, and private
              celebrations across Lagos.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="btn btn-gold rounded-full px-6 py-3.5 shadow-[0_10px_30px_-12px_#c49a55]"
                href="/menu"
              >
                Explore the menu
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
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                className="btn rounded-full border-ivory/30 bg-ivory/5 px-6 py-3.5 backdrop-blur-sm hover:border-ivory hover:bg-ivory hover:text-forest"
                href="#catering"
              >
                Plan catering in Lagos
              </a>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ivory/15 pt-6">
              {[
                ["12+", "Years cooking"],
                ["200+", "Events served"],
                ["4.9★", "Client rating"],
              ].map(([stat, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-semibold text-gold sm:text-3xl">
                    {stat}
                  </dt>
                  <dd className="mt-0.5 text-xs uppercase tracking-wide text-ivory/60">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Hero />
        </div>
      </section>

      {/* ---------------- Menu preview ---------------- */}
      <section className="wrap py-20 sm:py-24">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Nigerian food menu
            </p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              Made to delight Lagos.
            </h2>
            <p className="mt-3 max-w-md text-base text-forest/70">
              A rotating selection of Nigerian favourites — jollof rice, egusi
              soup, seafood okro, and more — cooked fresh and ready for any
              occasion.
            </p>
          </div>
          <Link
            className="btn self-start rounded-full border-forest/30 bg-white px-5 py-3 text-sm hover:border-gold hover:bg-gold hover:text-forest sm:self-auto"
            href="/menu"
          >
            Full menu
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
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <MealGrid />
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="bg-sage/50 py-20 sm:py-24">
        <div className="wrap">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              How to order Nigerian food in Lagos
            </p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              Three steps to a great meal.
            </h2>
            <p className="mt-3 text-base text-forest/70">
              No app, no account, no fuss. Just WhatsApp and a kitchen that
              knows what it's doing.
            </p>
          </div>

          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className="group relative rounded-2xl bg-white p-6 shadow-[0_20px_60px_-30px_#173d2b40] ring-1 ring-forest/10 transition-shadow hover:shadow-[0_24px_70px_-30px_#173d2b66]"
              >
                <span className="font-display text-5xl font-semibold text-gold/40 transition-colors group-hover:text-gold">
                  {s.n}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-forest">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/70">
                  {s.text}
                </p>

                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 text-gold md:block"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Story / quote ---------------- */}
      <section id="story" className="relative overflow-hidden bg-sage py-20 sm:py-28">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 font-display text-[16rem] leading-none text-forest/10 sm:text-[22rem]"
        >
          “
        </span>

        <figure className="wrap relative max-w-4xl text-center">
          <blockquote className="font-display text-3xl leading-[1.15] tracking-tight text-forest sm:text-5xl lg:text-6xl">
            “Until I discovered cooking, I was never really interested in
            anything.”
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-forest/40" />
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-forest/70">
              Funmi Odeku
            </span>
            <span className="text-sm text-forest/50">· Founder</span>
            <span aria-hidden="true" className="h-px w-8 bg-forest/40" />
          </figcaption>
        </figure>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="wrap py-20 sm:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            Reviews from Lagos
          </p>
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">
            Loved by hosts across Lagos.
          </h2>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li
              key={t.name}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-[0_20px_60px_-30px_#173d2b40] ring-1 ring-forest/10"
            >
              <div
                className="mb-4 flex gap-0.5 text-gold"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-forest/80">
                “{t.quote}”
              </blockquote>
              <footer className="mt-5 border-t border-forest/10 pt-4">
                <p className="font-semibold text-forest">{t.name}</p>
                <p className="text-sm text-forest/60">{t.role}</p>
              </footer>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------- Catering ---------------- */}
      <section
        id="catering"
        className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-gold/5 blur-3xl"
        />

        <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Catering in Lagos
            </p>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              You host.
              <span className="block text-gold">We handle the food.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-ivory/80">
              We provide corporate catering, event catering, and private dining
              across Lagos — from meetings in Victoria Island to weddings in
              Lekki and celebrations in Surulere.
            </p>

            <ul className="mt-8 space-y-3 text-ivory/85">
              {[
                "Custom Nigerian menus for any headcount",
                "Delivery and setup included across Lagos",
                "Dedicated coordinator from quote to cleanup",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3 w-3"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Quote />
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="wrap py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Frequently asked questions
            </p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">
              Everything you need to know.
            </h2>
            <p className="mt-4 max-w-sm text-base text-forest/70">
              Can't find what you're looking for? Message us on WhatsApp — we
              usually reply within the hour.
            </p>
          </div>

          <div className="divide-y divide-forest/10 rounded-2xl bg-white ring-1 ring-forest/10">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-medium text-forest transition-colors hover:text-gold">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest/60 transition-all group-open:rotate-45 group-open:border-gold group-open:bg-gold/10 group-open:text-gold"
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
                  </span>
                </summary>
                <div className="px-6 pb-6 text-sm leading-relaxed text-forest/70">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}