"use client";

import { useState, useEffect } from "react";

export default function Navbar({
  nombre,
  whatsapp,
}: {
  nombre: string;
  whatsapp: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#galeria", label: "Galeria" },
    { href: "#equipo", label: "Equipo" },
    { href: "#testimonios", label: "Opiniones" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-negro/98 backdrop-blur-md shadow-lg shadow-negro/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center relative z-50">
          <div className={`transition-all duration-500 ${scrolled ? "scale-90" : "scale-100"}`}>
            <span className="text-2xl font-heading font-black text-gradient tracking-wider">Deluxe</span>
            <span className="block text-[8px] uppercase tracking-[0.4em] text-blanco/40 font-light -mt-0.5">Barber Shop</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-10 items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.2em] text-blanco/70 hover:text-oro transition-colors duration-300 relative group font-medium"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-oro transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium bg-oro text-negro px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] hover:bg-oro-claro"
          >
            Reservar Cita
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative z-50 w-8 h-6 flex flex-col justify-between"
          aria-label="Menu"
        >
          <span
            className={`block w-full h-0.5 bg-blanco transition-all duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-[11px]" : ""
            }`}
          />
          <span
            className={`block w-full h-0.5 bg-oro transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-0" : ""
            }`}
          />
          <span
            className={`block w-full h-0.5 bg-blanco transition-all duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[11px]" : ""
            }`}
          />
        </button>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 bg-negro/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${
            menuOpen ? "menu-open" : "menu-closed"
          }`}
        >
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-heading font-light tracking-[0.2em] uppercase text-blanco/80 hover:text-oro transition-colors"
              style={{ transitionDelay: menuOpen ? `${i * 80}ms` : "0ms" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="btn-premium bg-oro text-negro px-10 py-3 text-sm font-bold uppercase tracking-[0.15em] mt-4"
          >
            Reservar Cita
          </a>
        </div>
      </div>
    </nav>
  );
}
