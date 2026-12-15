import type { Metadata } from "next";
import { Fraunces, Figtree } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { CartProvider } from "@/components/Cart";
import { site, wa } from "@/data/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--f-display",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--f-body",
  display: "swap",
});

const description =
  "Discover Nigerian meals and corporate and event catering from Niseyok Kitchen in Lagos. Explore our menu and make an enquiry.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Niseyok Kitchen | Nigerian Restaurant & Catering in Lagos",
    template: "%s | Niseyok Kitchen",
  },
  description,
  keywords: [
    "Nigerian restaurant Lagos",
    "catering Lagos",
    "event catering",
    "corporate catering",
    "Nigerian food",
    "Ojuelegba restaurant",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    siteName: site.name,
    locale: "en_NG",
    type: "website",
    title: "Niseyok Kitchen | Nigerian Restaurant & Catering in Lagos",
    description,
    url: site.url,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Niseyok Kitchen — Nigerian meals and catering in Lagos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Niseyok Kitchen | Nigerian Restaurant & Catering in Lagos",
    description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /* ---------- Structured data ---------- */
  const restaurantLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/og-image.jpg`,
    logo: `${site.url}/logo.png`,
    priceRange: "₦₦",
    servesCuisine: ["Nigerian", "West African"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.5111,
      longitude: 3.3597,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    sameAs: [site.instagram, `https://wa.me/${site.phone.replace(/\D/g, "")}`],
    hasMenu: `${site.url}/menu`,
    acceptsReservations: "True",
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-NG",
    publisher: { "@id": `${site.url}/#restaurant` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/menu?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="en-NG"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <CartProvider>
          {/* Skip link for keyboard users */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
          >
            Skip to content
          </a>

          <Header />

          <main id="main">{children}</main>

          <Footer />

          <WhatsAppFab />
        </CartProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
      </body>
    </html>
  );
}