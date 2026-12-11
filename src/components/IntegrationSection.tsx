import { Cpu, Database, Layers } from "lucide-react";

const businessNodes = [
  { label: "VENTAS Y CRM", pos: "top-4 left-4 sm:top-6 sm:left-6" },
  { label: "OPERACIONES", pos: "top-4 right-4 sm:top-6 sm:right-6" },
  { label: "INVENTARIO Y PEDIDOS", pos: "bottom-4 left-4 sm:bottom-6 sm:left-6" },
  { label: "FINANZAS Y REPORTES", pos: "bottom-4 right-4 sm:bottom-6 sm:right-6" },
];

export default function IntegrationSection() {
  return (
    <section
      id="integracion"
      className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-900 border-y border-line"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft px-3 py-1 rounded-full bg-scene-800 border border-line inline-block">
              Integración total
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Nos integramos a tus operaciones
            </h2>
            <div className="section-hairline" />
            <p className="text-ink-soft text-base leading-relaxed">
              No necesitas desechar las herramientas que ya usa tu equipo. Conectamos tus hojas de
              cálculo, WhatsApp, sistemas de ventas y bases de datos mediante APIs y flujos
              automatizados en <strong className="text-white font-medium">n8n</strong>.
            </p>
            <p className="text-sm text-ink-mute leading-relaxed">
              Cada capa tecnológica trabaja coordinada: el software captura los datos, las
              integraciones eliminan la digitación manual y la IA acelera las decisiones.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-3xl liquid-glass p-6 sm:p-10 min-h-[380px] sm:min-h-[420px] flex items-center justify-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/[0.07] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/[0.05] blur-3xl"
              />

              {/* Líneas SVG punteadas conectando los 4 nodos al núcleo central */}
              <svg
                aria-hidden="true"
                viewBox="0 0 560 400"
                className="pointer-events-none absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M 110 55 L 280 200 M 450 55 L 280 200 M 110 345 L 280 200 M 450 345 L 280 200"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  fill="none"
                />
              </svg>

              {/* 4 chips de áreas de negocio */}
              {businessNodes.map((node) => (
                <div
                  key={node.label}
                  className={`absolute ${node.pos} z-10 px-3 py-1.5 rounded-full liquid-glass-pill text-[10px] sm:text-[11px] font-mono tracking-wider text-white/90`}
                >
                  {node.label}
                </div>
              ))}

              {/* Núcleo central: Arquitectura JAX */}
              <div className="relative z-20 w-full max-w-[270px] rounded-2xl liquid-glass p-4">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-mute text-center mb-3">
                  NÚCLEO JAX INTEGRADO
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-scene-800 border border-line text-sm text-ink-soft">
                    <Layers className="w-4 h-4 text-silver shrink-0" />
                    <span className="font-medium">Aplicaciones Web</span>
                  </div>

                  <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-scene-800 border border-line text-sm text-ink-soft">
                    <Database className="w-4 h-4 text-silver shrink-0" />
                    <span className="font-medium">APIs &amp; Bases de Datos</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white text-obsidian text-sm font-semibold glow-silver">
                    <div className="flex items-center gap-2.5">
                      <Cpu className="w-4 h-4 shrink-0" />
                      <span>n8n + Automatización IA</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
