"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    q: "¿Cómo funciona el esquema de pago 40% / 30% / 30%?",
    a: "Iniciamos con un 40% al aprobar la propuesta y el documento de alcance. El 30% intermedio se abona contra un entregable funcional verificable, y el 30% final al entregar y validar el sistema en producción.",
  },
  {
    q: "¿Cuál es la diferencia entre los proyectos demostrativos y un sistema a medida?",
    a: "Los casos como AgroAlerta o Delivery App muestran nuestra arquitectura y capacidad técnica en módulos reales. Cuando contratas un desarrollo a medida, adaptamos o construimos desde cero los flujos específicos de tu negocio.",
  },
  {
    q: "¿Los precios incluyen dominio, hosting o consumo de APIs de IA?",
    a: "No. Para total transparencia, los servicios externos (dominio, servidor/hosting o créditos de APIs) se detallan por separado y quedan a nombre del cliente para que siempre tengas el control total de tu infraestructura.",
  },
  {
    q: "¿Pueden integrar herramientas que ya usamos como Excel, WhatsApp o un CRM?",
    a: "Sí. Mediante n8n, webhooks y APIs REST conectamos formularios, hojas de cálculo, WhatsApp Business, correos y bases de datos sin obligarte a cambiar toda tu operación de un día para otro.",
  },
  {
    q: "¿Qué incluye el mantenimiento mensual opcional?",
    a: "El mantenimiento (desde S/100/mes) es un servicio independiente que cubre monitoreo preventivo, respaldos, actualizaciones de seguridad y ajustes menores continuos para que tu sistema opere sin interrupciones.",
  },
];

function FaqNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let width = 0;
    let height = 0;

    const nodes = Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2;
      const radius = 0.22 + ((i * 37) % 100) / 360;
      return {
        bx: 0.5 + Math.cos(angle) * radius * 1.15,
        by: 0.5 + Math.sin(angle) * radius * 0.88,
        phase: i * 0.7,
        speed: 0.008 + (i % 4) * 0.003,
        r: i % 5 === 0 ? 3 : 2,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      if (!prefersReducedMotion) tick += 1;

      const coords = nodes.map((n) => ({
        x: (n.bx + Math.sin(tick * n.speed + n.phase) * 0.025) * width,
        y: (n.by + Math.cos(tick * n.speed + n.phase) * 0.025) * height,
        r: n.r,
      }));

      ctx.lineWidth = 0.8;
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dx = coords[i].x - coords[j].x;
          const dy = coords[i].y - coords[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.25;
            ctx.strokeStyle = `rgba(212, 212, 216, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(coords[i].x, coords[i].y);
            ctx.lineTo(coords[j].x, coords[j].y);
            ctx.stroke();
          }
        }
      }

      for (const c of coords) {
        ctx.fillStyle = c.r > 2 ? "rgba(255,255,255,0.9)" : "rgba(161,161,170,0.75)";
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Red de nodos conectados JAX"
      className="w-full h-56 sm:h-64 block"
    />
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="relative w-full py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16 bg-scene-950 border-b border-line"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-soft px-3 py-1 rounded-full bg-scene-900 border border-line inline-block mb-4">
              Preguntas frecuentes
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dudas comunes antes de iniciar
            </h2>
            <p className="text-ink-soft text-sm sm:text-base leading-relaxed mb-8">
              Claridad desde el primer mensaje: cómo cotizamos, qué entregamos y cómo protegemos tu
              inversión.
            </p>

            <div className="rounded-2xl liquid-glass overflow-hidden">
              <FaqNetworkCanvas />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl liquid-glass liquid-glass-interactive ${
                    isOpen ? "border-white/30" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span
                      className="text-base sm:text-lg font-semibold text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                        isOpen
                          ? "bg-white text-obsidian border-white"
                          : "bg-scene-800 text-silver border-line"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm text-ink-soft leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
