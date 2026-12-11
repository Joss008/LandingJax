"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { site, solutionTypes, whatsappUrl } from "@/lib/site";

const processSteps = [
  {
    num: "01",
    title: "Diagnóstico y alcance",
    desc: "Revisamos tu operación actual y definimos por escrito funcionalidades, entregables y plazos antes de empezar.",
  },
  {
    num: "02",
    title: "Desarrollo por hitos",
    desc: "Construimos el software o integración con avances verificables para que valides cada etapa.",
  },
  {
    num: "03",
    title: "Entrega y soporte",
    desc: "Desplegamos la solución en tu infraestructura, capacitamos a tu equipo y te acompañamos en la evolución.",
  },
];

export default function QuoteSection() {
  const [selectedId, setSelectedId] = useState<string>(solutionTypes[0].id);

  const selected =
    solutionTypes.find((item) => item.id === selectedId) ?? solutionTypes[0];

  const message = `Hola JAX, me gustaría solicitar una cotización personalizada para: ${selected.name}.`;

  const actionHref =
    whatsappUrl(message) ??
    `mailto:${site.email}?subject=${encodeURIComponent(selected.name)}&body=${encodeURIComponent(message)}`;

  return (
    <section
      id="proceso"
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
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft block mb-3">
            Metodología y alcance
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Cómo trabajamos cada proyecto
          </h2>
          <p className="text-ink-soft text-base mt-4 leading-relaxed">
            Cada solución se cotiza según su alcance real y necesidades operativas. Trabajamos con
            entregables claros, sin sorpresas.
          </p>
        </div>

        {/* 3 pasos de metodología */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {processSteps.map((step) => (
            <div
              key={step.num}
              className="liquid-glass liquid-glass-interactive rounded-2xl p-6 sm:p-7"
            >
              <span className="font-mono text-sm font-semibold text-white block mb-3 tabular-nums">
                {step.num}
              </span>
              <h3
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Selector de tipo de solución para cotización a medida (sin precios fijos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {solutionTypes.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`text-left p-5 rounded-2xl border transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.99] cursor-pointer ${
                    active
                      ? "bg-scene-800 border-white/45 shadow-[0_0_28px_rgba(255,255,255,0.1)]"
                      : "bg-scene-900/70 border-line hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-mute">
                      {item.timeline}
                    </span>
                  </div>
                  <h4
                    className="text-base sm:text-lg font-semibold text-white mb-1.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{item.scope}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 relative liquid-glass text-ink rounded-2xl p-6 sm:p-8 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px metallic-shimmer"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-mute">
              Propuesta a medida
            </p>
            <h3
              className="text-2xl font-bold text-white mt-1 mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {selected.name}
            </h3>
            <p className="text-sm text-ink-soft leading-relaxed pb-5 border-b border-line">
              {selected.scope}
            </p>

            <ul className="py-5 space-y-2.5 border-b border-line text-sm text-ink-soft">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <span>Documento de alcance y funcionalidades por escrito</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <span>Avances por hitos y entregas verificables</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                <span>Cotización ajustada a la complejidad real de tu negocio</span>
              </li>
            </ul>

            <div className="pt-5 space-y-4">
              <div className="flex items-start gap-2.5 text-xs text-ink-mute leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>
                  Cuéntanos qué necesitas y te enviamos una propuesta clara con tiempos y alcance.
                </span>
              </div>

              <a
                href={actionHref}
                target={actionHref.startsWith("http") ? "_blank" : undefined}
                rel={actionHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-silver text-obsidian font-semibold text-sm py-3.5 px-6 rounded-full active:scale-[0.98] transition-[transform,background-color] duration-150 ease-out glow-silver"
              >
                <span>Solicitar cotización</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
