import { ArrowUpRight, Bot, Check, Code2, Compass, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import ConnectedArchitecture from "@/components/ConnectedArchitecture";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import HeroBurnHeadline from "@/components/HeroBurnHeadline";
import ParticleMascot from "@/components/ParticleMascot";
import StackMarquee from "@/components/StackMarquee";
import { services, site } from "@/lib/site";

const serviceIcons = [Code2, Bot, Compass];

const aboutPillars = [
  {
    num: "01",
    title: "Software a la medida",
    desc: "Diseñamos sistemas web y paneles operativos pensados exactamente para el flujo de tu negocio, sin plantillas rígidas.",
    icon: Code2,
  },
  {
    num: "02",
    title: "APIs e Inteligencia Artificial",
    desc: "Conectamos tus herramientas mediante APIs y webhooks para automatizar tareas repetitivas y acelerar respuestas.",
    icon: Workflow,
  },
  {
    num: "03",
    title: "Entregas claras por hitos",
    desc: "Trabajamos con alcance definido por escrito, avances verificables y acompañamiento cercano desde el diagnóstico hasta producción.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <div>
      {/* 1. INICIO */}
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

              <HeroBurnHeadline />

              <p className="text-ink-soft text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                En <strong className="font-semibold text-white">JAX</strong> desarrollamos
                software a medida, automatizaciones mediante APIs e integraciones con IA para que
                empresas y pymes operen con orden, velocidad y control.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 bg-white hover:bg-silver text-obsidian font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full active:scale-[0.97] transition-[transform,background-color] duration-150 ease-out glow-silver"
                >
                  <span>Cotizar proyecto</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#soluciones"
                  className="group/btn relative overflow-hidden inline-flex items-center gap-2 bg-scene-900 border border-line-strong text-ink font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full active:scale-[0.96] transition-[transform,border-color] duration-150 ease-out"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-right scale-x-0 bg-white transition-transform duration-200 ease-out group-hover/btn:origin-left group-hover/btn:scale-x-100"
                  />
                  <span className="relative z-10 transition-colors duration-200 group-hover/btn:text-obsidian">
                    Ver soluciones
                  </span>
                </a>
              </div>

              <div className="pt-6 border-t border-line grid grid-cols-2 gap-6 max-w-md mx-auto lg:mx-0">
                <div>
                  <p
                    className="text-2xl sm:text-3xl font-bold text-white tabular-nums"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    3 LÍNEAS
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-mute mt-1">
                    Software · APIs · Consultoría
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

            <div className="lg:col-span-6 flex flex-col items-center">
              <ParticleMascot />
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-mute mt-2 text-center">
                Mueve el cursor o haz clic para dispersar · Se reforma automáticamente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOSOTROS */}
      <section
        id="nosotros"
        className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-900 border-b border-line overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-white/[0.04] blur-3xl"
        />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft px-3 py-1 rounded-full liquid-glass-pill inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-white" />
                <span>Nosotros</span>
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Tecnología accesible con rigor técnico
              </h2>
              <div className="section-hairline" />
              <p className="text-ink-soft text-base leading-relaxed">
                En <strong className="text-white font-semibold">JAX</strong> ayudamos a negocios,
                pymes y equipos en crecimiento a resolver problemas operativos reales mediante
                software personalizado, integraciones y automatización práctica.
              </p>
              <p className="text-sm text-ink-mute leading-relaxed">
                Priorizamos soluciones claras que se adapten a tu forma de trabajar, evitando
                sistemas complejos que nadie usa.
              </p>
              <div className="pt-2">
                <a
                  href="#soluciones"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-silver transition-colors duration-150"
                >
                  <span>Explorar nuestras soluciones</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {aboutPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="liquid-glass liquid-glass-interactive rounded-2xl p-5 sm:p-6 flex items-start gap-4 sm:gap-5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-scene-800 border border-line flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <span className="font-mono text-xs text-ink-mute tabular-nums">
                          {pillar.num}
                        </span>
                        <h3
                          className="text-lg sm:text-xl font-bold text-white"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-sm text-ink-soft leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUCIONES */}
      <section
        id="soluciones"
        className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-950 border-b border-line"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft block mb-3">
              Soluciones
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Qué construimos para tu negocio
            </h2>
            <div className="section-hairline mt-5 mb-5" />
            <p className="text-ink-soft text-base leading-relaxed">
              Tres líneas enfocadas en impacto operativo: software a medida, integración de sistemas
              mediante APIs y acompañamiento digital.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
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

          <ConnectedArchitecture />
          <StackMarquee />
        </div>
      </section>

      {/* 4. FAQ */}
      <FaqSection />

      {/* 5. CONTACTO */}
      <ContactSection />
    </div>
  );
}
