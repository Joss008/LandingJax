"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const summary = `Hola JAX, soy ${name || "un cliente"}${
      company ? ` (${company})` : ""
    }. Correo: ${email || "no indicado"}. Consulta: ${details || "Quisiera cotizar una solución."}`;

    const target =
      whatsappUrl(summary) ??
      `mailto:${site.email}?subject=${encodeURIComponent(
        `Consulta JAX — ${company || name || "Nuevo proyecto"}`
      )}&body=${encodeURIComponent(summary)}`;

    window.open(target, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section
      id="contacto"
      className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-950 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] opacity-40"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft px-3 py-1 rounded-full bg-scene-900 border border-line inline-block">
              Contacto
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Hablemos de tu operación
            </h2>
            <p className="text-ink-soft text-base leading-relaxed">
              Atendemos negocios y pymes en Perú (tiendas, restaurantes, distribuidoras, agro) y
              equipos internacionales que buscan desarrollo externo y automatización confiable.
            </p>

            <div className="pt-2 border-t border-line space-y-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">
                  Tiempo de respuesta
                </p>
                <p className="text-white font-semibold text-base mt-0.5 tabular-nums">
                  &lt; 24 horas hábiles
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-ink-soft hover:text-white transition-colors duration-150"
                >
                  <Mail className="w-4 h-4 text-silver" />
                  <span className="font-mono">{site.email}</span>
                </a>
                {whatsappUrl() && (
                  <a
                    href={whatsappUrl("Hola JAX, quiero consultar por un proyecto.") ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm text-ink-soft hover:text-white transition-colors duration-150"
                  >
                    <MessageSquare className="w-4 h-4 text-silver" />
                    <span className="font-mono">WhatsApp Business directo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="relative liquid-glass rounded-3xl p-6 sm:p-8 space-y-5 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px metallic-shimmer"
              />
              <div className="flex items-center justify-between gap-4">
                <h3
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Cuéntanos sobre tu proyecto
                </h3>
                <span className="font-mono text-[11px] text-ink-mute">SIN COMPROMISO</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ink-mute mb-1.5"
                  >
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full px-4 py-3 rounded-xl bg-scene-950 border border-line text-sm text-white placeholder:text-ink-mute/60 focus:outline-none focus:border-white/50 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ink-mute mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full px-4 py-3 rounded-xl bg-scene-950 border border-line text-sm text-white placeholder:text-ink-mute/60 focus:outline-none focus:border-white/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ink-mute mb-1.5"
                >
                  Empresa o rubro
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ej. Distribuidora, agroindustria, restaurante, startup"
                  className="w-full px-4 py-3 rounded-xl bg-scene-950 border border-line text-sm text-white placeholder:text-ink-mute/60 focus:outline-none focus:border-white/50 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ink-mute mb-1.5"
                >
                  Proceso o solución que necesitas
                </label>
                <textarea
                  id="contact-details"
                  rows={3}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe brevemente qué proceso quieres automatizar o qué sistema necesitas..."
                  className="w-full px-4 py-3 rounded-xl bg-scene-950 border border-line text-sm text-white placeholder:text-ink-mute/60 focus:outline-none focus:border-white/50 transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-white hover:bg-silver text-obsidian font-semibold text-sm px-7 py-3.5 rounded-full active:scale-[0.97] transition-[transform,background-color] duration-150 ease-out glow-silver cursor-pointer"
                >
                  <span>Enviar consulta</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-soft">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>Abriendo canal directo de contacto.</span>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
