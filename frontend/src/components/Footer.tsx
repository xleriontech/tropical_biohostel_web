"use client";

import { useEffect, useState } from "react";
import SiteBrand from "./SiteBrand";
import { InstagramIcon } from "./icons";

const INSTAGRAM_URL = "https://www.instagram.com/tropical_biohostel";
const INSTAGRAM_HANDLE = "@tropical_biohostel";
const SIEMBRA_API = (process.env.NEXT_PUBLIC_SIEMBRA_API_URL || "https://tropicalbiohostel.com/siembra").replace(/\/+$/, "");

type Metodo = { tipo?: string; activo?: boolean; numero?: string | null };

function textoPago(metodos: Metodo[] | null): string {
  if (!metodos) {
    return "Puedes reservar en línea y coordinar el pago según la experiencia. Para apadrinar árboles, por defecto tenemos transferencia por Nequi o Daviplata al 320 907 9174 con comprobante por WhatsApp.";
  }
  const activos = metodos.filter((m) => m && m.activo);
  const tipos = activos.map((m) => String(m.tipo || "").toUpperCase());
  const tienePasarela = tipos.includes("PAYPAL");
  const manuales = activos.filter((m) => ["NEQUI", "DAVIPLATA", "TRANSFERENCIA"].includes(String(m.tipo || "").toUpperCase()));
  if (tienePasarela && manuales.length > 0) {
    const nombres = manuales.map((m) => m.tipo === "DAVIPLATA" ? "Daviplata" : m.tipo === "NEQUI" ? "Nequi" : "transferencia").join(" o ");
    return `Sí, hay pagos en línea disponibles (PayPal). También puedes pagar por ${nombres} al 320 907 9174 enviando el comprobante por WhatsApp.`;
  }
  if (tienePasarela) {
    return "Sí, hay pagos en línea disponibles (PayPal). Si necesitas otra opción, escríbenos por WhatsApp al 320 907 9174.";
  }
  if (manuales.length > 0) {
    const nombres = manuales.map((m) => m.tipo === "DAVIPLATA" ? "Daviplata" : m.tipo === "NEQUI" ? "Nequi" : "transferencia").join(" o ");
    const num = manuales.find((m) => m.numero)?.numero || "3209079174";
    return `Por el momento no hay pago en línea con pasarela. La opción disponible es transferencia por ${nombres} al ${num}, enviando el comprobante por WhatsApp al 320 907 9174.`;
  }
  return "Por el momento no hay pago en línea activo. Escríbenos por WhatsApp al 320 907 9174 y te indicamos la opción de pago disponible.";
}

export default function Footer() {
  const [metodos, setMetodos] = useState<Metodo[] | null>(null);

  useEffect(() => {
    let vivo = true;
    fetch(`${SIEMBRA_API}/tablero.php`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!vivo) return;
        if (d && Array.isArray(d.metodosPago)) setMetodos(d.metodosPago);
        else setMetodos([]);
      })
      .catch(() => {
        if (vivo) setMetodos([]);
      });
    return () => { vivo = false; };
  }, []);

  return (
    <footer className="mt-20 border-t border-input">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <SiteBrand className="h-11 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Tropical Biohostel — Naturaleza que se vive, sabores que se descubren, experiencias que permanecen.
            Finca rural a 10 minutos del casco urbano de Nocaima, Cundinamarca: 30 % de bosque nativo,
            400 plantas de café, frutales y huerta de aromáticas. Tres cabañas con baño privado (hasta 10
            huéspedes), Cosmic Bungalow, comedor para 10 y cocina abierta.
          </p>
          <p className="mt-3 text-sm">
            <a href="/en/" className="text-primary hover:underline">Read in English</a>
          </p>
          <div className="mt-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Contacto</p>
            <div className="mt-2 flex flex-col gap-2 text-sm">
              <a href="tel:+573209079174" className="font-medium text-foreground hover:text-primary hover:underline">+57 320 907 9174</a>
              <a href="https://wa.me/573209079174" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary hover:underline">WhatsApp: +57 320 907 9174</a>
              <a href="mailto:reservas@tropicalbiohostel.com" className="text-muted-foreground hover:text-primary hover:underline">reservas@tropicalbiohostel.com</a>
              <a href="mailto:hola@tropicalbiohostel.com" className="text-muted-foreground hover:text-primary hover:underline">hola@tropicalbiohostel.com</a>
              <a href="mailto:luna@tropicalbiohostel.com" className="text-muted-foreground hover:text-primary hover:underline">luna@tropicalbiohostel.com</a>
            </div>
          </div>
          <div className="mt-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Síguenos</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2.5 rounded-2xl border border-input bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              title="Instagram · Tropical Biohostel"
            >
              <InstagramIcon className="h-5 w-5 shrink-0" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Recorrer</p>
          <div className="mt-3 flex flex-col items-start gap-2 text-sm">
            <a href="/cosmic-bungalow/" className="font-medium hover:underline">Cosmic Bungalow</a>
            <a href="/territorio/" className="hover:underline">Territorio</a>
            <a href="/gastronomia/" className="hover:underline">Gastronomía</a>
            <a href="/experiencias/" className="hover:underline">Experiencias</a>
            <a href="/rutas/" className="hover:underline">Rutas del café</a>
            <a href="/fical-y-el-cafe/" className="hover:underline">Fical y el café</a>
            <a href="/bienestar/" className="hover:underline">Bienestar · Yoga, Tai Chi, Chi Kung</a>
            <a href="/donaciones/" className="font-medium hover:underline">Donar · Siembra y carbono 🌱</a>
            <a href="/busqueda-inteligente/" className="hover:underline">Zemisqua · Buscador ancestral</a>
            <a href="/guardados/" className="hover:underline">Guardados</a>
            <a href="/privacidad/" className="hover:underline text-xs">Política de privacidad</a>
            <a href="/terminos/" className="hover:underline text-xs">Términos y condiciones</a>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Antes de reservar</p>
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <details className="rounded-2xl border border-input bg-white px-4 py-3">
              <summary className="cursor-pointer font-medium text-foreground">¿Cómo evitan la doble reserva?</summary>
              <p className="mt-2 leading-relaxed">
                Verificamos tus fechas contra nuestras reservas y los calendarios de Airbnb/Booking antes de confirmar.
              </p>
            </details>
            <details className="rounded-2xl border border-input bg-white px-4 py-3">
              <summary className="cursor-pointer font-medium text-foreground">¿El pago es en línea?</summary>
              <p className="mt-2 leading-relaxed">{textoPago(metodos)}</p>
            </details>
            <details className="rounded-2xl border border-input bg-white px-4 py-3">
              <summary className="cursor-pointer font-medium text-foreground">¿Yoga, Chi Kung o Tai Chi están incluidos?</summary>
              <p className="mt-2 leading-relaxed">
                Una vez realizada tu reserva podrás programarlos según disponibilidad, en especial en Cosmic Bungalow.
              </p>
            </details>
          </div>
        </div>
      </div>
      <div className="border-t border-input px-4 py-4 text-center text-xs text-muted-foreground md:px-6">
        <p>Tropical Biohostel · Nocaima, Cundinamarca · Naturaleza que se vive · Sabores que se descubren · Experiencias que permanecen</p>
        <p className="mt-1">RNT 52552</p>
        <p className="mt-1.5">
          Sitio desarrollado por{" "}
          <a href="https://xlerion.com.co" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
            Xlerion - Colombia
          </a>
          {" · "}
          <a
            href="/manual-de-imagen.html"
            target="_blank"
            rel="noopener"
            className="font-medium text-primary hover:underline"
          >
            Manual de identidad visual
          </a>
        </p>
      </div>
    </footer>
  );
}
