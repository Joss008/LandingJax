"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import MetallicPaint from "@/components/MetallicPaint";
import { site, whatsappUrl } from "@/lib/site";

const navLinks = [
  { label: "Inicio", href: "#inicio", id: "inicio" },
  { label: "Nosotros", href: "#nosotros", id: "nosotros" },
  { label: "Soluciones", href: "#soluciones", id: "soluciones" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Contacto", href: "#contacto", id: "contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);

  const contactHref =
    whatsappUrl("Hola JAX, me gustaría cotizar una solución digital.") ??
    `mailto:${site.email}`;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className={`fixed left-0 right-0 mx-auto z-50 flex items-center justify-between px-4 sm:px-6 md:px-10 transition-[top,width,max-width,height,background-color,border-color,border-radius,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          scrolled
            ? "top-2 sm:top-3 md:top-4 w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-5xl liquid-glass-pill rounded-full h-14 sm:h-16"
            : "top-0 w-full max-w-full bg-transparent border border-transparent rounded-none h-20 sm:h-24"
        }`}
      >
        <Link
          href="#inicio"
          aria-label="JAX Technology Solutions"
          className="flex items-center group focus:outline-none shrink-0"
        >
          <div
            className={`transition-[width,height,opacity,transform] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.03] ${
              scrolled
                ? "w-[104px] sm:w-[116px] h-9 sm:h-10 opacity-100"
                : "w-[128px] sm:w-[144px] h-11 sm:h-12 opacity-95 group-hover:opacity-100"
            }`}
          >
            <MetallicPaint
              imageSrc="/logo.png"
              color="#ffffff"
              density={2.2}
              softness={0.12}
              dispersion={0.08}
              distortion={0.06}
              edgeBend={0.65}
              scale={0.92}
              speed={0.9}
              mouseTilt={0.6}
              intro={true}
            />
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive ? "text-white" : "text-white/65 hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={contactHref}
            target={contactHref.startsWith("http") ? "_blank" : undefined}
            rel={contactHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className={`hidden md:inline-flex items-center gap-1.5 bg-white text-obsidian rounded-full font-semibold hover:bg-silver active:scale-[0.97] transition-[transform,background-color,padding,font-size] duration-200 ease-out glow-silver ${
              scrolled ? "px-4 py-1.5 text-xs" : "px-5 py-2 text-sm"
            }`}
          >
            <span>Cotizar</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="md:hidden text-white/80 hover:text-white p-2 rounded-full active:scale-[0.95] transition-[transform,color] duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-20 left-4 right-4 bg-scene-900/95 backdrop-blur-xl border border-white/15 rounded-2xl p-6 space-y-2 shadow-2xl">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 px-3 rounded-xl text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-ink-soft hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href={contactHref}
                target={contactHref.startsWith("http") ? "_blank" : undefined}
                rel={contactHref.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-white text-obsidian py-3 rounded-full font-semibold text-sm active:scale-[0.98] transition-transform duration-150"
              >
                <span>Cotizar proyecto</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
