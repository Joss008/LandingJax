const stackItems = [
  { name: "React", tag: "UI" },
  { name: "Next.js", tag: "Web" },
  { name: "TypeScript", tag: "Tipado" },
  { name: "Node.js", tag: "Backend" },
  { name: "PostgreSQL", tag: "Datos" },
  { name: "REST APIs", tag: "Integración" },
  { name: "Webhooks", tag: "Eventos" },
  { name: "Tailwind CSS", tag: "Diseño" },
  { name: "Inteligencia Artificial", tag: "Automatización" },
];

export default function StackMarquee() {
  const repeated = [...stackItems, ...stackItems];

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-mute">
          Tecnologías con las que construimos
        </span>
        <span className="font-mono text-[11px] text-ink-mute hidden sm:inline">
          Arquitectura moderna y escalable
        </span>
      </div>

      <div className="group/drift relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-stack-drift">
          {repeated.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="mr-3.5 flex items-center gap-3 px-4 py-3 rounded-2xl liquid-glass shrink-0"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-scene-950/85 border border-line text-accent">
                {item.tag}
              </span>
              <span
                className="text-sm font-semibold text-ink whitespace-nowrap"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
