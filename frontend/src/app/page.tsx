import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Tropical Biohostel — Naturaleza que se vive | Nocaima",
  description:
    "Eco-hostel en Nocaima, Cundinamarca. Cabañas, Cosmic Bungalow, gastronomía del territorio, rutas de café, bienestar y experiencias en la naturaleza.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tropical Biohostel — Naturaleza que se vive | Nocaima",
    description:
      "Eco-hostel en Nocaima con cabañas, Cosmic Bungalow, gastronomía del territorio, café, cacao y bienestar.",
    url: "/",
    images: [{ url: "/fotos/BioHostel1.webp", width: 1200, height: 630, alt: "Tropical Biohostel en Nocaima" }],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
