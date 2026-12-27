"use client";

import { useState } from "react";
import { Cpu, Database, Layers } from "lucide-react";

type AreaId = "ventas" | "operaciones" | "inventario" | "finanzas";
type LayerId = "apps" | "apis" | "ia";

interface AreaData {
  id: AreaId;
  label: string;
  headline: string;
  description: string;
  activeLayer: LayerId;
  tools: string[];
}

const areas: AreaData[] = [
  {
    id: "ventas",
    label: "VENTAS Y CRM",
    headline: "Captura y seguimiento comercial sin digitación manual",
    description:
      "Conectamos tus formularios web, WhatsApp y CRM para registrar prospectos automáticamente, asignar responsables y responder en minutos.",
    activeLayer: "ia",
    tools: ["Formularios Web", "WhatsApp Business", "CRM / Leads"],
  },
  {
    id: "operaciones",
    label: "OPERACIONES",
    headline: "Flujos internos ordenados y trazabilidad en tiempo real",
    description:
      "Centralizamos solicitudes, estados de atención y alertas entre áreas mediante paneles web y webhooks conectados a tus herramientas.",
    activeLayer: "apps",
    tools: ["Panel Operativo", "Roles y Permisos", "Alertas Automáticas"],
  },
  {
    id: "inventario",
    label: "INVENTARIO Y PEDIDOS",
    headline: "Stock, despachos y entregas sincronizados al instante",
    description:
      "Integramos tu catálogo, pedidos y repartos con tu base de datos para evitar quiebres de stock y mantener visibilidad de cada entrega.",
    activeLayer: "apis",
    tools: ["Catálogo & Stock", "Gestión de Pedidos", "Control de Repartos"],
  },
  {
    id: "finanzas",
    label: "FINANZAS Y REPORTES",
    headline: "Consolidación de ingresos, gastos y métricas clave",
    description:
      "Unificamos registros de ventas, costos operativos y hojas de cálculo en reportes claros para tomar decisiones con datos reales.",
    activeLayer: "apis",
    tools: ["Hojas de Cálculo", "Reportes de Campaña", "Indicadores KPI"],
  },
];

const layers: { id: LayerId; label: string; detail: string; icon: typeof Layers }[] = [
  {
    id: "apps",
    label: "Apps Web",
    detail: "Interfaces rápidas en React y Next.js adaptadas a cada rol de tu equipo.",
    icon: Layers,
  },
  {
    id: "apis",
    label: "APIs & Datos",
    detail: "Conexión segura entre bases de datos, sistemas existentes y servicios externos.",
    icon: Database,
  },
  {
    id: "ia",
    label: "APIs + IA",
    detail: "Automatización inteligente para clasificar mensajes, resumir datos y acelerar respuestas.",
    icon: Cpu,
  },
];

export default function ConnectedArchitecture() {
  const [selectedAreaId, setSelectedAreaId] = useState<AreaId>("ventas");
  const [manualLayer, setManualLayer] = useState<LayerId | null>(null);

  const currentArea = areas.find((a) => a.id === selectedAreaId) ?? areas[0];
  const currentLayerId = manualLayer ?? currentArea.activeLayer;
  const currentLayer = layers.find((l) => l.id === currentLayerId) ?? layers[2];

  const handleSelectArea = (id: AreaId) => {
    setSelectedAreaId(id);
    setManualLayer(null);
  };

  return (
    <div className="rounded-3xl liquid-glass p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 space-y-3">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent block">
          Arquitectura conectada
        </span>
        <h3
          className="text-2xl sm:text-3xl font-bold text-ink tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {currentArea.headline}
        </h3>
        <p className="text-sm text-ink-soft leading-relaxed">{currentArea.description}</p>

        <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Áreas de integración">
          {areas.map((area) => {
            const isActive = area.id === selectedAreaId;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectArea(area.id)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono tracking-wider transition-[background-color,color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                  isActive
                    ? "bg-accent text-obsidian font-semibold glow-accent"
                    : "bg-scene-950/80 border border-line text-ink-soft hover:text-ink hover:border-line-strong"
                }`}
              >
                {area.label}
              </button>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px] font-mono text-ink-mute">
          <span>Conecta:</span>
          {currentArea.tools.map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-0.5 rounded-md bg-scene-950/85 border border-line text-ink-soft"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {layers.map((layer) => {
            const Icon = layer.icon;
            const isActive = layer.id === currentLayerId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setManualLayer(layer.id)}
                className={`flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl text-sm transition-[background-color,color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                  isActive
                    ? "bg-accent text-obsidian font-semibold glow-accent"
                    : "bg-scene-950/80 border border-line text-ink-soft hover:border-line-strong hover:text-ink"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-obsidian" : "text-accent"}`} />
                  <span className="font-medium">{layer.label}</span>
                </div>
                {isActive && <span className="w-2 h-2 rounded-full bg-obsidian shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="px-4 py-3 rounded-2xl bg-scene-950/80 border border-line text-xs sm:text-sm text-ink-soft leading-relaxed">
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent mr-2">
            {currentLayer.label}:
          </span>
          {currentLayer.detail}
        </div>
      </div>
    </div>
  );
}
