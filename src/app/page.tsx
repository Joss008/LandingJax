import { ArrowUpRight, Bot, Check, Code2, Compass } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import IntegrationSection from "@/components/IntegrationSection";
import ParticleMascot from "@/components/ParticleMascot";
import PortfolioSection from "@/components/PortfolioSection";
import QuoteSection from "@/components/QuoteSection";
import { services, site } from "@/lib/site";

const metrics = [
  { value: "3", label: "Líneas de solución" },
  { value: "40%", label: "Adelanto para iniciar" },
  { value: "n8n + IA", label: "Automatización operativa" },
  { value: "100%", label: "Alcance definido por escrito" },
];

const processSteps = [
  {
    num: "01",
    title: "Diagnóstico claro",
    desc: "Entendemos tu proceso actual, cuellos de botella y definimos un alcance cerrado con entregables y plazos.",
  },
  {
    num: "02",
    title: "Desarrollo e integración",
    desc: "Construimos el software o flujo automatizado con entregas parciales verificables para tu tranquilidad.",
  },
  {
    num: "03",
    title: "Puesta en marcha",
    desc: "Desplegamos la solución, capacitamos a tu equipo y ofrecemos mantenimiento continuo si lo necesitas.",
  },
];

const serviceIcons = [Code2, Bot, Compass];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section
        id="inicio"
        className="relative w-full min-h-[calc(100vh-4rem)] flex items-center overflow-hidden scroll-mt-16 bg-scene-950 bg-grid-dark border-b border-line"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-scene-950"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 sm:pt-32 sm:pb-24 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-pill text-xs font-mono text-ink-soft">
                <span className="w-2 h-2 rounded-full bg-white glow-accent" />
                <span>{site.location}</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-ink"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="block">Transformamos procesos</span>
                <span className="block mt-1 metallic-text">en soluciones digitales.</span>
              </h1>

              <p className="text-ink-soft text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                En <strong className="font-semibold text-white">JAX</strong> desarrollamos
                software a medida, automatizaciones con n8n e integraciones con IA para que
                empresas y pymes operen con orden, velocidad y control.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#cotizacion"
                  className="inline-flex items-center gap-2 bg-white hover:bg-silver text-obsidian font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full active:scale-[0.97] transition-[transform,background-color] duration-150 ease-out glow-silver"
                >
                  <span>Cotizar proyecto</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#portafolio"
                  className="inline-flex items-center gap-2 bg-scene-900 border border-line-strong text-ink hover:bg-scene-800 font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full active:scale-[0.97] transition-[transform,background-color] duration-150 ease-out"
                >
                  <span>Ver portafolio</span>
                </a>
              </div>

              {/* KPI Strip inspirado en inel.pe */}
              <div className="pt-6 border-t border-line grid grid-cols-2 gap-6 max-w-md mx-auto lg:mx-0">
                <div>
                  <p
                    className="text-2xl sm:text-3xl font-bold text-white tabular-nums"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    3 LÍNEAS
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-mute mt-1">
                    Software · n8n · Consultoría
                  </p>
                </div>
                <div>
                  <p
                    className="text-2xl sm:text-3xl font-bold text-white tabular-nums"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    100%
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-mute mt-1">
                    Alcance definido por escrito
                  </p>
                </div>
              </div>
            </div>

            {/* Mascota JAX interactiva en partículas (sin card) */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <ParticleMascot />
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-mute mt-2 text-center">
                Mueve el cursor o haz clic para dispersar · Se reforma automáticamente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="bg-scene-900 border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {metrics.map((item) => (
              <div key={item.label} className="text-center">
                <p
                  className="text-2xl sm:text-3xl font-bold text-white tabular-nums"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.value}
                </p>
                <p className="text-ink-mute text-xs sm:text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section
        id="servicios"
        className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-950 border-b border-line"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft block mb-3">
              Líneas comerciales
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Qué construimos para tu negocio
            </h2>
            <div className="section-hairline mt-5 mb-5" />
            <p className="text-ink-soft text-base leading-relaxed">
              Priorizamos soluciones concretas que generan retorno operativo: software a medida y
              automatización de procesos, respaldados por asesoría técnica clara.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const Icon = serviceIcons[idx] ?? Code2;
              return (
                <article
                  key={service.code}
                  className={`rounded-2xl liquid-glass liquid-glass-interactive p-6 sm:p-8 flex flex-col justify-between ${
                    service.featured ? "border-white/25" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-11 h-11 rounded-xl bg-scene-800 border border-line text-white flex items-center justify-center">
                        <Icon className="w-5 h-5 text-silver" />
                      </div>
                      <span
                        className={`font-mono text-[11px] font-medium px-2.5 py-1 rounded-full ${
                          service.featured
                            ? "bg-white/10 text-white border border-white/20"
                            : "bg-scene-800 border border-line text-ink-mute"
                        }`}
                      >
                        {service.badge}
                      </span>
                    </div>

                    <p className="font-mono text-xs text-ink-mute mb-1 tabular-nums">
                      LÍNEA {service.code}
                    </p>
                    <h3
                      className="text-2xl font-bold text-white tracking-tight mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-ink-soft text-sm leading-relaxed mb-6">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-5 border-t border-line">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check className="w-4 h-4 text-silver mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTAFOLIO */}
      <PortfolioSection />

      {/* INTEGRACIÓN DE OPERACIONES */}
      <IntegrationSection />

      {/* PROCESO DE TRABAJO */}
      <section className="bg-scene-900 border-b border-line py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-12">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft block mb-3">
              Metodología
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cómo trabajamos cada proyecto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
        </div>
      </section>

      {/* COTIZACIÓN / INVERSIÓN */}
      <QuoteSection />

      {/* PREGUNTAS FRECUENTES */}
      <FaqSection />

      {/* CONTACTO */}
      <ContactSection />
    </div>
  );
}
