"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSearch } from "@/lib/SearchContext";
import { Brain, BookOpen, ChevronDown, Coffee, Compass, Flower2, HeartHandshake, Leaf, Menu, Moon, MoonStar, ScrollText, Tent, UtensilsCrossed, X } from "lucide-react";
import SiteBrand from "./SiteBrand";

const EXPLORAR_LINKS = [
  { href: "/territorio", label: "Territorio", Icon: Leaf },
  { href: "/gastronomia", label: "Gastronomía", Icon: UtensilsCrossed },
  { href: "/comidas", label: "Menús y Comidas", Icon: UtensilsCrossed },
  { href: "/rutas", label: "Rutas del café", Icon: Coffee },
  { href: "/fical-y-el-cafe", label: "Fical y el café", Icon: BookOpen },
  { href: "/bienestar", label: "Bienestar", Icon: Flower2 },
  { href: "/donaciones", label: "Donar", Icon: HeartHandshake },
  { href: "/terminos", label: "Términos", Icon: ScrollText },
  { href: "/en", label: "English", Icon: Compass },
];

export default function NavBar() {
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { setOpenSearch } = useSearch();
  const [menuOpen, setMenuOpen] = useState(false);

  const checkUser = () => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try { setUser(JSON.parse(stored)); return; } catch {}
    }
    setUser(null);
  };

  useEffect(() => {
    setMounted(true);
    checkUser();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "user") checkUser();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("auth-change", checkUser);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpenSearch(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("auth-change", checkUser);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Re-check cuando cambia la ruta y cerrar el menú móvil
  useEffect(() => {
    if (mounted) checkUser();
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
    router.refresh();
  };

  if (!mounted) return null;

  return (
    <nav className="themed-nav sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/" className="no-dark nav-logo flex shrink-0 items-center gap-2 text-xl font-black tracking-tight text-primary">
            <SiteBrand />
          </a>
          <div className="flex items-center gap-2 lg:gap-4">
            <div className="hidden md:flex items-center gap-3 mr-4 border-r pr-4 nav-divide">
              <div className="group relative">
                <button className="nav-link flex items-center gap-1 text-sm">
                  Hospedaje <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-1 pt-2 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="themed-drop overflow-hidden rounded-xl border bg-white shadow-lg">
                    <a
                      href="/categoria/hostales/"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:text-foreground"
                    >
                      Nuestros alojamientos
                    </a>
                    <a
                      href="/cosmic-bungalow/"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:text-foreground"
                    >
                      <MoonStar className="h-4 w-4" />
                      Cosmic Bungalow
                    </a>
                    <a
                      href="/cabana-de-la-luna/"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:text-foreground"
                    >
                      <Moon className="h-4 w-4" />
                      Cabaña de la Luna
                    </a>
                    <a
                      href="/glamping/"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:text-foreground"
                    >
                      <Tent className="h-4 w-4" />
                      Glamping
                    </a>
                  </div>
                </div>
              </div>
              <a href="/experiencias/" className="nav-link text-sm">
                Experiencias
              </a>
              <div className="group relative">
                <button className="nav-link flex items-center gap-1 text-sm">
                  Explorar <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-1 pt-2 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="themed-drop overflow-hidden rounded-xl border bg-white shadow-lg">
                    {EXPLORAR_LINKS.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground"
                      >
                        <l.Icon className="h-4 w-4" />
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <a href="/busqueda-inteligente/" title="Zemisqua · Buscador ancestral" className="flex items-center gap-1.5 text-sm font-medium text-[hsl(var(--menu))] hover:opacity-85">
                <Brain className="h-4 w-4" />
                Zemisqua
              </a>
            </div>
            <a
              href="/donaciones/"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 px-4 py-2 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg lg:inline-flex"
              title="Donar · Siembra y carbono"
            >
              <HeartHandshake className="h-4 w-4" /> Donar
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="nav-box rounded-lg border p-2 transition-colors md:hidden"
              title="Menú"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button type="button" aria-label="Buscar" onClick={() => setOpenSearch(true)} className="nav-box flex items-center gap-1.5 rounded-full border bg-muted px-3 py-1.5 text-sm transition-colors">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <span className="hidden lg:inline">Buscar</span>
              <kbd className="hidden xl:inline-flex ml-1 items-center gap-0.5 rounded border border-input bg-white px-1.5 text-[10px] text-muted-foreground">Ctrl+K</kbd>
            </button>
            {user ? (
              <div className="hidden items-center gap-2 lg:gap-3 md:flex">
                {(user.role === "admin" || user.role === "propietario") && (
                  <a href="/admin/" className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">
                    Admin
                  </a>
                )}
                <span className="nav-link hidden max-w-24 truncate text-xs xl:inline">{user.nombre || user.email}</span>
                <button
                  onClick={handleLogout}
                  className="nav-link text-xs hover:text-destructive"
                  title="Cerrar sesión"
                >
                  Salir
                </button>
              </div>
            ) : (
              <a href="/auth/login/" className="nav-link hidden text-sm md:inline">
                Iniciar Sesión
              </a>
            )}
          </div>
        </div>

        {/* Menú móvil */}
        {menuOpen && (
          <div id="mobile-nav" className="border-t px-4 py-3 md:hidden">
            <div className="grid gap-1">
              {[
                { href: "/categoria/hostales", label: "Hospedaje" },
                { href: "/experiencias", label: "Experiencias" },
                ...EXPLORAR_LINKS.filter(
                  (l) => l.href !== "/experiencias"
                ).map((l) => ({ href: l.href, label: l.label })),
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="m-link rounded-lg px-3 py-2.5 text-sm"
                >
                  {l.label}
                </a>
              ))}
              <a href="/busqueda-inteligente/" className="m-active flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium">
                <Brain className="h-4 w-4" /> Zemisqua · Buscador ancestral
              </a>
              {user ? (
                <>
                  {(user.role === "admin" || user.role === "propietario") && (
                    <a href="/admin/" className="rounded-lg px-3 py-2.5 text-sm font-medium text-[hsl(var(--menu))]">
                      Admin
                    </a>
                  )}
                  <button
                    onClick={handleLogout}
                    className="m-link rounded-lg px-3 py-2.5 text-left text-sm"
                  >
                    Cerrar Sesión ({user.nombre || user.email})
                  </button>
                </>
              ) : (
                <a href="/auth/login/" className="m-link rounded-lg px-3 py-2.5 text-sm">
                  Iniciar Sesión
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
