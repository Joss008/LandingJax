"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { formatPEN } from "@/lib/format";
import { maintenancePlan, pricingCatalog, site, whatsappUrl } from "@/lib/site";

export default function QuoteSection() {
  const [selectedId, setSelectedId] = useState<string>(pricingCatalog[0].id);
  const [includeMaintenance, setIncludeMaintenance] = useState<boolean>(false);

  const selected =
    pricingCatalog.find((item) => item.id === selectedId) ?? pricingCatalog[0];

  const upfront = Math.round(selected.minPrice * 0.4);
  const milestone = Math.round(selected.minPrice * 0.3);
  const delivery = selected.minPrice - upfront - milestone;

  const message = `Hola JAX, me interesa cotizar: ${selected.name} (${selected.range})${
    includeMaintenance ? ` + ${maintenancePlan.name}` : ""
  }.`;

  const actionHref =
    whatsappUrl(message) ??
    `mailto:${site.email}?subject=${encodeURIComponent(selected.name)}&body=${encodeURIComponent(message)}`;

  return (
    <section
      id="cotizacion"
      className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-950 bg-grid-dark text-ink overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-white/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-white/[0.05] blur-3xl"
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-accent block mb-3">
            Inversión y alcance
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Proyectos de alcance definido
          </h2>
          <p className="text-ink-soft text-base mt-4 leading-relaxed">
            Trabajamos por entregables claros, sin sorpresas ni horas infladas. Selecciona un servicio
            para ver el rango inicial orientativo y la estructura de pago.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selector de servicios */}
          <div className="lg:col-span-7 space-y-3">
            {pricingCatalog.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.99] cursor-pointer ${
                    active
                      ? "bg-scene-800 border-white/45 shadow-[0_0_28px_rgba(255,255,255,0.1)]"
                      : "bg-scene-900/80 border-line hover:border-line-strong"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span
                      className="text-lg font-semibold text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.name}
                    </span>
                    <span className="font-mono text-sm font-semibold text-white tabular-nums px-3 py-1 rounded-full bg-white/10 border border-white/10">
                      {item.range}
                    </span>
                  </div>
                  <p className="text-sm text-ink-soft leading-relaxed mb-2">{item.scope}</p>
                  <span className="font-mono text-xs text-ink-mute">
                    Plazo estimado: {item.timeline}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIncludeMaintenance((prev) => !prev)}
              className={`w-full text-left p-5 rounded-2xl border transition-[background-color,border-color] duration-150 ease-out cursor-pointer flex items-start justify-between gap-4 ${
                includeMaintenance
                  ? "bg-accent-soft border-accent text-white"
                  : "bg-scene-900/60 border-line hover:border-line-strong"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-base text-white">
                    + {maintenancePlan.name}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-silver">
                    {maintenancePlan.range}
                  </span>
                </div>
                <p className="text-sm text-ink-soft">{maintenancePlan.description}</p>
              </div>
              <span
                className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150 ${
                  includeMaintenance
                    ? "bg-white border-white text-obsidian"
                    : "border-line-strong bg-scene-950"
                }`}
              >
                {includeMaintenance && <Check className="w-4 h-4" />}
              </span>
            </button>
          </div>

          {/* Resumen de cotización */}
          <div className="lg:col-span-5 relative liquid-glass text-ink rounded-2xl p-6 sm:p-8 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px metallic-shimmer"
            />
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-line">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-mute">
                  Resumen orientativo
                </p>
                <h3
                  className="text-2xl font-bold text-white mt-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selected.name}
                </h3>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-scene-800 border border-line text-ink-soft">
                {selected.timeline}
              </span>
            </div>

            <div className="py-5 border-b border-line">
              <p className="text-xs uppercase tracking-[0.14em] text-ink-mute mb-1">
                Rango de inversión
              </p>
              <p
                className="text-3xl font-bold text-white tabular-nums"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {selected.range}
              </p>
              {includeMaintenance && (
                <p className="text-xs font-medium text-accent mt-1.5">
                  + {maintenancePlan.name} ({maintenancePlan.range})
                </p>
              )}
            </div>

            <div className="py-5 space-y-3 border-b border-line">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                Esquema de pago (referencia desde {formatPEN(selected.minPrice)})
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">40% al iniciar el proyecto</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatPEN(upfront)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">30% avance / entregable intermedio</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatPEN(milestone)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">30% contra entrega y aceptación</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatPEN(delivery)}
                </span>
              </div>
            </div>

            <div className="pt-5 space-y-4">
              <div className="flex items-start gap-2.5 text-xs text-ink-mute leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>
                  Incluye documento de alcance, número de revisiones definido y detalle de servicios
                  externos (dominio, hosting o APIs) antes de iniciar.
                </span>
              </div>

              <a
                href={actionHref}
                target={actionHref.startsWith("http") ? "_blank" : undefined}
                rel={actionHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-silver text-obsidian font-semibold text-sm py-3.5 px-6 rounded-full active:scale-[0.98] transition-[transform,background-color] duration-150 ease-out glow-silver"
              >
                <span>Solicitar propuesta formal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
