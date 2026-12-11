"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers, Plus, Workflow, X } from "lucide-react";
import { caseStudies, CaseStudy, ProjectCategory, site, whatsappUrl } from "@/lib/site";

type FilterOption = "all" | ProjectCategory;

const filters: { id: FilterOption; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "software", label: "Software a medida" },
  { id: "automatizacion", label: "Automatización & APIs" },
];

const cardGradients: Record<string, string> = {
  "CB-01": "linear-gradient(135deg, #0b0b0e 0%, #27272f 52%, #050506 100%)",
  "CB-02": "linear-gradient(135deg, #121216 0%, #34343e 52%, #050506 100%)",
  "CB-03": "linear-gradient(135deg, #0e0e12 0%, #43434f 52%, #050506 100%)",
};

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const visibleProjects =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="portafolio"
      className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-950"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-accent block mb-3">
              Portafolio técnico
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Casos de estudio y soluciones
            </h2>
            <div className="section-hairline mt-5 mb-5" />
            <p className="text-ink-soft text-base max-w-xl leading-relaxed">
              Proyectos demostrativos y arquitecturas listas para adaptarse a las operaciones de tu negocio.
              Diferenciamos con transparencia los prototipos de las implementaciones productivas.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos"
            className="inline-flex p-1 rounded-full bg-scene-900 border border-line self-start"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-[background-color,color,box-shadow] duration-200 ease-out cursor-pointer ${
                    isActive
                      ? "bg-white text-obsidian glow-accent"
                      : "text-ink-mute hover:text-ink"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const Icon = project.category === "software" ? Layers : Workflow;
            const gradient =
              cardGradients[project.code] ??
              "linear-gradient(135deg, #11161f 0%, #2b3547 50%, #07090d 100%)";

            return (
              <article
                key={project.code}
                onClick={() => setSelected(project)}
                className="group relative flex flex-col justify-between liquid-glass liquid-glass-interactive rounded-2xl overflow-hidden cursor-pointer"
              >
                <div>
                  {/* Cabecera visual 135° con rejilla, viñeta inferior y botón flotante */}
                  <div
                    className="relative aspect-[16/10] overflow-hidden flex items-center justify-center"
                    style={{ background: gradient }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-grid-dark opacity-70"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-scene-900 via-scene-900/20 to-transparent"
                    />

                    {/* Icono central con escala suave en hover */}
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                      <Icon className="w-8 h-8 text-silver" />
                    </div>

                    {/* Pills superiores */}
                    <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 text-white tabular-nums">
                        {project.code}
                      </span>
                      <span className="text-[10px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white">
                        {project.status}
                      </span>
                    </div>

                    {/* Botón flotante que aparece y sube en hover */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(project);
                      }}
                      aria-label={`Ver ficha técnica de ${project.title}`}
                      className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-white text-obsidian glow-accent flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>

                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute mb-1.5">
                      {project.sector} · {project.categoryLabel}
                    </p>
                    <h3
                      className="text-xl sm:text-2xl font-bold text-ink tracking-tight mb-2.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-ink-soft text-sm leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-scene-800 border border-line text-ink-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-line flex items-center justify-between text-sm font-medium text-ink group-hover:text-accent transition-colors duration-150">
                    <span>Ver ficha técnica</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <div
            className="w-full max-w-2xl liquid-glass rounded-2xl overflow-hidden animate-[fadeScaleIn_180ms_cubic-bezier(0.22,1,0.36,1)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-scene-950 border-b border-line text-white flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-scene-800 border border-line text-silver">
                    {selected.code}
                  </span>
                  <span className="text-xs text-ink-mute">{selected.status}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="text-2xl font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar ficha técnica"
                className="p-1.5 rounded-lg text-ink-mute hover:text-white hover:bg-scene-800 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-scene-800 border border-line">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute mb-1.5">
                    Problema operativo
                  </p>
                  <p className="text-sm text-ink-soft leading-relaxed">{selected.problem}</p>
                </div>
                <div className="p-4 rounded-xl bg-scene-800 border border-line">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute mb-1.5">
                    Solución propuesta
                  </p>
                  <p className="text-sm text-ink-soft leading-relaxed">{selected.solution}</p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute mb-2.5">
                  Funcionalidades clave
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selected.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-ink">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-accent-soft border border-accent/25">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-1">
                  Impacto esperado
                </p>
                <p className="text-sm text-ink font-medium">{selected.outcome}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line">
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-scene-800 border border-line text-ink-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={
                    whatsappUrl(
                      `Hola JAX, vi el caso "${selected.title}" y me interesa una solución similar para mi negocio.`
                    ) ?? `mailto:${site.email}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white text-obsidian px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-silver active:scale-[0.97] transition-[transform,background-color] duration-150"
                >
                  <span>Solicitar demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
