import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";
import "./globals.css";
import RouteLoader from "@/components/RouteLoader";
import PublicChrome from "@/components/PublicChrome";
import { SearchProvider } from "@/lib/SearchContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import ClientWrapper from "@/components/ClientWrapper";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import InstallPrompt from "@/components/InstallPrompt";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-nido-serif", style: ["normal", "italic"], display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-hand", weight: ["400", "600", "700"], display: "swap" });

// Para despliegue en Cloudflare Pages descomenta la línea siguiente.
// export const runtime = "edge";

export const metadata: Metadata = {
  metadataBase: new URL("https://tropicalbiohostel.com"),
  title: {
    default: "Tropical Biohostel — Naturaleza que se vive | Nocaima",
    template: "%s | Tropical Biohostel",
  },
  description:
    "Tropical Biohostel en Nocaima: 3 cabañas con baño privado, Cosmic Bungalow de arquitectura sagrada hexagonal, gastronomía del territorio a la mesa, café, cacao, caminatas y bienestar (Yoga, Tai Chi, Chi Kung).",
  keywords: [
    "Tropical Biohostel",
    "Nocaima",
    "Cosmic Bungalow",
    "eco-hostel",
    "cabañas Nocaima",
    "yoga",
    "tai chi",
    "chi kung",
    "tour café cacao",
    "gastronomía consciente",
  ],
  manifest: "/manifest.webmanifest",
  applicationName: "Tropical Biohostel",
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://tropicalbiohostel.com/",
    siteName: "Tropical Biohostel",
    title: "Tropical Biohostel — Naturaleza que se vive | Nocaima",
    description:
      "Eco-hostel en Nocaima con cabañas, Cosmic Bungalow, gastronomía del territorio, café, cacao y bienestar.",
    images: [
      {
        url: "/fotos/BioHostel1.webp",
        width: 1200,
        height: 630,
        alt: "Tropical Biohostel en Nocaima",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tropical Biohostel — Naturaleza que se vive | Nocaima",
    description:
      "Eco-hostel en Nocaima con cabañas, Cosmic Bungalow, gastronomía del territorio, café, cacao y bienestar.",
    images: ["/fotos/BioHostel1.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    capable: true,
    title: "Tropical Biohostel",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false, address: false, email: false },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"],
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Tropical Biohostel",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#007A33" },
    { media: "(prefers-color-scheme: dark)", color: "#184E40" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://tropicalbiohostel.com/#organization",
      "name": "Tropical Biohostel",
      "url": "https://tropicalbiohostel.com/",
      "logo": "https://tropicalbiohostel.com/tropical-logo.svg",
      "image": "https://tropicalbiohostel.com/fotos/BioHostel1.webp",
      "telephone": "+57 320 907 9174",
      "sameAs": ["https://www.instagram.com/tropicalbiohostel/"]
    },
    {
      "@type": "WebSite",
      "@id": "https://tropicalbiohostel.com/#website",
      "url": "https://tropicalbiohostel.com/",
      "name": "Tropical Biohostel",
      "inLanguage": "es-CO",
      "publisher": { "@id": "https://tropicalbiohostel.com/#organization" }
    },
    {
      "@type": "LodgingBusiness",
      "@id": "https://tropicalbiohostel.com/#lodging",
      "name": "Tropical Biohostel",
      "url": "https://tropicalbiohostel.com/",
      "description": "Eco-hostel en Nocaima, Cundinamarca. Hospedaje en la naturaleza con cabañas, Cosmic Bungalow, gastronomía del territorio, rutas de café/cacao y experiencias de bienestar.",
      "image": [
        "https://tropicalbiohostel.com/fotos/BioHostel1.webp",
        "https://tropicalbiohostel.com/fotos/BioHostel10.webp",
        "https://tropicalbiohostel.com/fotos/cabana-luna-1.webp"
      ],
      "telephone": "+57 320 907 9174",
      "priceRange": "$",
      "identifier": {
        "@type": "PropertyValue",
        "name": "RNT",
        "value": "52552"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Nocaima",
        "addressRegion": "Cundinamarca",
        "addressCountry": "CO"
      },
      "areaServed": "Nocaima, Cundinamarca, Colombia",
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Cabañas con baño privado", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Cosmic Bungalow", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Gastronomía del territorio", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Rutas de café y cacao", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Yoga, Tai Chi y Chi Kung", "value": true }
      ],
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 5.0729309,
        "longitude": -74.4048365
      },
      "sameAs": ["https://www.instagram.com/tropicalbiohostel/"]
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${fraunces.variable} ${caveat.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <SearchProvider>
            <ClientWrapper>
              <RouteLoader />
              <PublicChrome slot="top" />
              <main>{children}</main>
              <PublicChrome slot="bottom" />
              <ServiceWorkerRegister />
              <InstallPrompt />
            </ClientWrapper>
          </SearchProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
